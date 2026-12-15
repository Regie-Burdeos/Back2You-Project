<?php

namespace App\Http\Controllers;

use App\Models\Report;
use App\Services\MatchFinder;
use Illuminate\Http\Request;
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
        $data = $this->validateReport($request);
        unset($data['photo']);

        if ($request->hasFile('photo')) {
            $data['photo_path'] = $request->file('photo')->store('reports', 'public');
        }

        // user_id is filled in from the logged-in student
        $report = $request->user()->reports()->create($data);

        // Look for possible matches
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

        $data = $this->validateReport($request);
        unset($data['photo']);

        if ($request->hasFile('photo')) {
            if ($report->photo_path) {
                Storage::disk('public')->delete($report->photo_path);
            }
            $data['photo_path'] = $request->file('photo')->store('reports', 'public');
        }

        $report->update($data);

        // Look for possible matches again, since the details may have changed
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
            'place_name' => 'required|string|max:255',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'osm_type' => 'nullable|string|max:50',
            'osm_id' => 'nullable|integer',
            'private_detail' => 'nullable|string|max:255',
            'status' => 'sometimes|in:open,returned',
        ]);
    }
}