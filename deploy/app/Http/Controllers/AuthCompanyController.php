<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Http\Requests\LoginCompanyRequest;
use App\Http\Requests\RegisterCompanyRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthCompanyController extends Controller
{
    public function register(RegisterCompanyRequest $request)
    {
        try {
            $company = Company::create($request->validated());
            $token = $company->createToken('api_token')->plainTextToken;

            return response()->json([
                'company' => $company,
                'token' => $token
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'error' => [
                    'code' => 'INTERNAL_ERROR',
                    'message' => 'Une erreur interne est survenue. Veuillez réessayer plus tard.'
                ]
            ], 500);
        }
    }

    public function login(LoginCompanyRequest $request)
    {
        $data = $request->validated();
        $company = Company::where('email', $data['email'])->first();

        if (!$company || !Hash::check($data['password'], $company->password)) {
            return response()->json([
                'error' => [
                    'code' => 'INVALID_CREDENTIALS',
                    'message' => 'Les identifiants sont incorrects.'
                ]
            ], 401);
        }

        $token = $company->createToken('api_token')->plainTextToken;

        return response()->json([
            'company' => $company,
            'token' => $token
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Déconnecté avec succès.']);
    }

    public function me(Request $request)
    {
        return auth()->user()->load('advertisements');
}
}
