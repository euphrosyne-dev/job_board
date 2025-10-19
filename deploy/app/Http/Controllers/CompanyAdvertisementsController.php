<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;
use App\Models\Company;
use App\Models\Application;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Storage;

class CompanyAdvertisementsController extends Controller
{
	protected function assertMembershipOrAbort(Request $request, Company $company): void
	{
		$people = $request->user();
		if (!$company->members()->where('people_id', $people->id)->exists()) {
			abort(response()->json(['message' => 'Non autorisé'], 403));
		}
	}

	public function index(Request $request, int $companyId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);
		return response()->json($company->advertisements()->latest()->get());
	}

	public function store(Request $request, int $companyId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);

		$validatedData = $request->validate([
			'name' => 'required|string|max:255',
			'description' => 'required|string',
			'country' => 'required|string|max:255',
			'city' => 'required|string|max:255',
			'region' => 'required|string|max:255',
			'remote_work' => ['required', Rule::in(['UNKNOWN', 'FULL', 'HYBRID', 'NONE'])],
			'job_type' => ['required', Rule::in(['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE'])],
			'salary' => 'required|integer|min:0',
		]);

		$advertisement = $company->advertisements()->create($validatedData);
		return response()->json($advertisement, 201);
	}

	public function show(Request $request, int $companyId, int $advertisementId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);
		$ad = Advertisement::where('company_id', $company->id)->findOrFail($advertisementId);
		return response()->json($ad);
	}

	public function update(Request $request, int $companyId, int $advertisementId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);

		$ad = Advertisement::where('company_id', $company->id)->findOrFail($advertisementId);

		$validatedData = $request->validate([
			'name' => 'required|string|max:255',
			'description' => 'required|string',
			'country' => 'required|string|max:255',
			'city' => 'required|string|max:255',
			'region' => 'required|string|max:255',
			'remote_work' => ['required', Rule::in(['UNKNOWN', 'FULL', 'HYBRID', 'NONE'])],
			'job_type' => ['required', Rule::in(['PERMANENT', 'INTERNSHIP', 'FIXED_TERM', 'APPRENTICESHIP', 'FREELANCE'])],
			'salary' => 'required|integer|min:0',
		]);

		$ad->update($validatedData);
		return response()->json($ad);
	}

	public function destroy(Request $request, int $companyId, int $advertisementId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);

		$ad = Advertisement::where('company_id', $company->id)->findOrFail($advertisementId);
		$ad->delete();
		return response()->json(null, 204);
	}

	public function candidates(Request $request, int $companyId, int $advertisementId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);

		$ad = Advertisement::where('company_id', $company->id)->findOrFail($advertisementId);
		$applications = $ad->applications()
			->orderByDesc('created_at')
			->get([
				'id',
				'advertisement_id',
				'people_id',
				'cv_path',
				'applicant_first_name',
				'applicant_last_name',
				'applicant_email',
				'applicant_phone',
				'applicant_country',
				'applicant_city',
				'applicant_region',
				'applicant_zip_code',
				'applicant_gender',
				'applicant_birthday',
				'created_at',
			]);

		return response()->json($applications);
	}

    public function downloadCvByApplication(Request $request, int $companyId, int $applicationId)
	{
		$company = Company::findOrFail($companyId);
		$this->assertMembershipOrAbort($request, $company);
		$application = Application::findOrFail($applicationId);
		$ad = Advertisement::where('company_id', $company->id)->findOrFail($application->advertisement_id);
		if (!$application->cv_path) {
			return response()->json(['message' => 'Aucun CV disponible'], 404);
		}

        $absolutePath = $this->getCvAbsolutePath((string) $application->cv_path);
		if (!$absolutePath) {
			return response()->json(['message' => 'Fichier introuvable'], 404);
		}
		return response()->download($absolutePath, basename($absolutePath));
	}

    private function getCvAbsolutePath(string $cvPath): ?string
	{
		$normalized = ltrim($cvPath, '/');
		$normalized = (string) preg_replace('#^public/#', '', $normalized);
		$basename = basename($normalized);

		$locations = [
			['disk' => 'public', 'path' => $normalized],
			['disk' => 'public', 'path' => 'cvs/' . $basename],
			['disk' => 'local',  'path' => $normalized],
			['disk' => 'local',  'path' => 'cvs/' . $basename],
		];
		foreach ($locations as $loc) {
			if (Storage::disk($loc['disk'])->exists($loc['path'])) {
				return Storage::disk($loc['disk'])->path($loc['path']);
			}
		}

		$generic = storage_path('app/' . $normalized);
		if (file_exists($generic)) {
			return $generic;
		}
		return null;
	}
}
