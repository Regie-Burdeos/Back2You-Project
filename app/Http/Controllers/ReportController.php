<?php

namespace App\Http\Controllers;

use App\Models\Place;
use App\Models\Report;
use App\Models\ReportMatch;
use App\Services\MatchFinder;
use App\Services\WeatherService;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->validate([
            'type' => 'nullable|in:lost,found',
            'category' => 'nullable|string|max:100',
            'status' => 'nullable|in:open,returned',
            'search' => 'nullable|string|max:100',
        ]);

        $reports = Report::with('user:id,name')
            ->when($filters['type'] ?? null, fn ($query, $value) => $query->where('type', $value))
            ->when($filters['category'] ?? null, fn ($query, $value) => $query->where('category', $value))
            ->when($filters['status'] ?? null, fn ($query, $value) => $query->where('status', $value))
            ->when($filters['search'] ?? null, function ($query, $term) {
                $safe = addcslashes($term, '%_\\');

                $query->where(function ($inner) use ($safe) {
                    $inner->where('title', 'ilike', "%{$safe}%")
                        ->orWhere('description', 'ilike', "%{$safe}%")
                        ->orWhere('place_name', 'ilike', "%{$safe}%");
                });
            })
            ->latest()
            ->orderByDesc('id')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('reports/index', [
            'reports' => $reports,
            'filters' => array_merge(
                ['type' => null, 'category' => null, 'status' => null, 'search' => null],
                $filters,
            ),
            'categories' => Report::query()->distinct()->orderBy('category')->pluck('category'),
        ]);
    }

    public function create()
    {
        return Inertia::render('reports/create');
    }

    public function store(Request $request)
    {
        $data = $this->applyPlace($this->validateReport($request));
        unset($data['photo']);

        if ($request->hasFile('photo')) {
            $data['photo_path'] = $request->file('photo')->store('reports', 'public');
        }

        $report = $request->user()->reports()->create($data);

        $this->attachWeather($report);

        app(MatchFinder::class)->findFor($report);

        return redirect()->route('reports.index');
    }

    public function show(Request $request, Report $report)
    {
        $user = $request->user();

        $canClaim = $report->status === 'open' && $report->user_id !== $user->id;
        $claimMode = $report->type === 'found' ? 'owner' : 'finder';
        $ownType = $report->type === 'found' ? 'lost' : 'found';

        $claim = null;
        $myReports = [];

        if ($canClaim) {
            $claim = ReportMatch::query()
                ->where($report->type === 'found' ? 'found_report_id' : 'lost_report_id', $report->id)
                ->whereHas(
                    $report->type === 'found' ? 'lostReport' : 'foundReport',
                    fn ($query) => $query->where('user_id', $user->id),
                )
                ->latest('id')
                ->first(['id', 'lost_report_id', 'found_report_id', 'status', 'claim_answer', 'claimed_by']);

            $myReports = Report::where('user_id', $user->id)
                ->where('type', $ownType)
                ->where('status', 'open')
                ->latest()
                ->get(['id', 'title']);
        }

        return Inertia::render('reports/show', [
            'report' => $report->load('user:id,name'),
            'can_claim' => $canClaim,
            'claim_mode' => $claimMode,
            'my_reports' => $myReports,
            'my_claim' => $claim,
        ]);
    }

    public function edit(Request $request, Report $report)
    {
        $this->ownerOnly($request, $report);

        return Inertia::render('reports/edit', [
            'report' => $report->makeVisible('private_detail'),
        ]);
    }

    public function update(Request $request, Report $report)
    {
        $this->ownerOnly($request, $report);

        $data = $this->applyPlace($this->validateReport($request), $report);
        unset($data['photo']);

        if ($request->hasFile('photo')) {
            if ($report->photo_path) {
                Storage::disk('public')->delete($report->photo_path);
            }
            $data['photo_path'] = $request->file('photo')->store('reports', 'public');
        }

        $report->update($data);

        if ($report->wasChanged(['event_date', 'latitude', 'longitude']) || $report->precipitation_mm === null) {
            $this->attachWeather($report);
        }

        app(MatchFinder::class)->findFor($report);

        return redirect()->route('reports.show', $report);
    }

    public function destroy(Request $request, Report $report)
    {
        $this->ownerOnly($request, $report);

        if ($report->photo_path) {
            Storage::disk('public')->delete($report->photo_path);
        }

        $report->delete();

        return redirect()->route('reports.index');
    }

    private function applyPlace(array $data, ?Report $report = null): array
    {
        if (! empty($data['place_id'])) {
            $place = Place::find($data['place_id']);

            if ($place) {
                $data['place_name'] = $place->name;
                $data['latitude'] = $place->latitude;
                $data['longitude'] = $place->longitude;
                $data['osm_type'] = $place->osm_type;
                $data['osm_id'] = $place->osm_id;
            }
        } elseif (
            $report
            && ! array_key_exists('latitude', $data)
            && isset($data['place_name'])
            && $data['place_name'] !== $report->place_name
        ) {
            $data['latitude'] = null;
            $data['longitude'] = null;
            $data['osm_type'] = null;
            $data['osm_id'] = null;
        }

        unset($data['place_id']);

        return $data;
    }

    private function attachWeather(Report $report): void
    {
        $rain = app(WeatherService::class)->rainfallFor(
            Carbon::parse($report->event_date)->toDateString(),
            $report->latitude !== null ? (float) $report->latitude : null,
            $report->longitude !== null ? (float) $report->longitude : null,
        );

        $report->update([
            'precipitation_mm' => $rain,
            'weather_checked_at' => now(),
        ]);
    }

    private function ownerOnly(Request $request, Report $report): void
    {
        abort_unless($report->user_id === $request->user()->id, 403);
    }

    private function validateReport(Request $request): array
    {
        return $request->validate([
            'type' => 'required|in:lost,found',
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:2000',
            'category' => 'required|string|max:100',
            'photo' => 'nullable|image|max:2048',
            'event_date' => 'required|date|before_or_equal:today',
            'place_id' => 'nullable|integer|exists:places,id',
            'place_name' => 'required_without:place_id|nullable|string|max:255',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'osm_type' => 'nullable|in:node,way,relation',
            'osm_id' => 'nullable|integer',
            'private_detail' => 'nullable|string|max:255',
            'status' => 'sometimes|in:open,returned',
        ]);
    }
}