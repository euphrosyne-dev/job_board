<?php

namespace App\Http\Controllers;

use App\Models\Advertisement;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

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
		return response()->json($ad->candidates);
	}
}



