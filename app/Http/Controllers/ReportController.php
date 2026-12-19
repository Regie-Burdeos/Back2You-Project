<?php

namespace App\Http\Controllers;

use App\Models\Place;
use App\Models\Report;
use App\Services\MatchFinder;
use App\Services\WeatherService;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index()
    {
        return Inertia::render('reports/index', [
            'reports' => Report::with('user:id,name')->latest()->paginate(12),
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

    public function show(Report $report)
    {
        return Inertia::render('reports/show', [
            'report' => $report->load('user:id,name'),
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

        $data = $this->applyPlace($this->validateReport($request));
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

    private function applyPlace(array $data): array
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