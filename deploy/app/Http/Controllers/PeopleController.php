<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;
use App\Models\Application;
use Illuminate\Http\Request;
use App\Http\Requests\UpdatePeopleRequest;
use App\Http\Requests\PeopleApplyRequest;

class PeopleController extends Controller
{
    public function updateMe(UpdatePeopleRequest $request)
    {
        $people = $request->user();
        $data = $request->validated();

        $people->fill($data);
        $people->save();

        return response()->json($people);
    }

    public function myApplications(Request $request)
    {
        $people = $request->user();
        $applications = Application::with('advertisement.company')
            ->where('people_id', $people->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json($applications);
    }

    public function apply(PeopleApplyRequest $request, int $id)
    {
        $people = $request->user();

        $ad = Advertisement::findOrFail($id);

        $cvPath = null;
        if ($request->hasFile('cv')) {
            $cvPath = $request->file('cv')->store('cvs', 'local');
        }

        $application = Application::firstOrCreate([
            'advertisement_id' => $ad->id,
            'people_id' => $people->id,
        ], [
            'cv_path' => $cvPath,
        ]);

        if (!$application->wasRecentlyCreated && $cvPath) {
            $application->cv_path = $cvPath;
            $application->save();
        }

        return response()->json([
            'message' => 'Candidature enregistrée',
            'application' => $application,
        ], 201);
    }

    public function deleteApply(Request $request, int $id)
    {
        $people = $request->user();
        $application = Application::where('people_id', $people->id)
            ->where('advertisement_id', $id)
            ->firstOrFail();

        $application->delete();

        return response()->json(['message' => 'Candidature annulée.']);
    }

    public function deleteMe(Request $request)
    {
        $people = $request->user();
        if (method_exists($people, 'tokens')) {
            $people->tokens()->delete();
        }
        $people->delete();

        return response()->json(['message' => 'Compte supprimé.']);
    }
}


