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
            $cvPath = $request->file('cv')->store('cvs', 'public');
        }

        $snapshot = [
            'applicant_first_name' => $request->input('first_name', $people->first_name),
            'applicant_last_name' => $request->input('last_name', $people->last_name),
            'applicant_email' => $request->input('email', $people->email),
            'applicant_phone' => $request->input('phone', $people->phone),
            'applicant_country' => $request->input('country', $people->country),
            'applicant_city' => $request->input('city', $people->city),
            'applicant_region' => $request->input('region', $people->region),
            'applicant_zip_code' => $request->input('zip_code', $people->zip_code),
            'applicant_gender' => $request->input('gender', $people->gender),
            'applicant_birthday' => $request->input('birthday', $people->birthday),
        ];

        $application = Application::firstOrCreate([
            'advertisement_id' => $ad->id,
            'people_id' => $people->id,
        ], array_merge([
            'cv_path' => $cvPath,
        ], $snapshot));

        if (!$application->wasRecentlyCreated && $cvPath) {
            $application->cv_path = $cvPath;
            $application->save();
        }

        if (!$application->wasRecentlyCreated) {
            $updated = false;
            foreach ($snapshot as $field => $value) {
                if (!is_null($request->input(str_replace('applicant_', '', $field)))) {
                    $application->{$field} = $value;
                    $updated = true;
                }
            }
            if ($updated) {
                $application->save();
            }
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
