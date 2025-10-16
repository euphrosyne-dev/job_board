<?php

namespace App\Http\Controllers;

use App\Models\People;
use Illuminate\Http\Request;
use App\Http\Requests\RegisterPeopleRequest;
use App\Http\Requests\LoginPeopleRequest;
use Illuminate\Support\Facades\Hash;

class AuthPeopleController extends Controller
{
    public function register(RegisterPeopleRequest $request)
    {
        $data = $request->validated();

        $people = People::create($data);
        $token = $people->createToken('api_token')->plainTextToken;

        return response()->json([
            'people' => $people,
            'token' => $token,
        ], 201);
    }

    public function login(LoginPeopleRequest $request)
    {
        $data = $request->validated();

        $people = People::where('email', $data['email'])->first();
        if (!$people || !Hash::check($data['password'], $people->password)) {
            return response()->json([
                'message' => 'Identifiants invalides',
                'errors' => [
                    'email' => ['Identifiants invalides']
                ],
            ], 401);
        }

        $token = $people->createToken('api_token')->plainTextToken;

        return response()->json([
            'people' => $people,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnecté.']);
    }

    public function me(Request $request)
    {
        return response()->json($request->user()->load(['companies', 'ownedCompanies']));
    }
}


