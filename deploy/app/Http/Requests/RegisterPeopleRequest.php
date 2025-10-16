<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;

class RegisterPeopleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $maxBirthday = now()->subYears(16)->toDateString();

        return [
            'first_name' => ['required', 'string', 'min:2', 'max:255'],
            'last_name' => ['required', 'string', 'min:2', 'max:255'],
            'email' => ['required', 'email', 'unique:people,email'],
            'password' => ['required', 'string', 'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{6,}$/'],
            'gender' => ['required', 'in:MALE,FEMALE,UNDEFINED'],
            'birthday' => ['required', 'date', 'before_or_equal:'.$maxBirthday],
            'country' => ['required', 'string', 'min:2'],
            'city' => ['required', 'string', 'min:2'],
        ];
    }

    public function messages(): array
    {
        return [
            'first_name.required' => 'Prénom requis',
            'first_name.min' => 'Prénom requis (min 2 caractères)',
            'last_name.required' => 'Nom requis',
            'last_name.min' => 'Nom requis (min 2 caractères)',

            'email.required' => 'Email requis',
            'email.email' => 'Email invalide',
            'email.unique' => 'Email déjà utilisé',

            'password.required' => 'Mot de passe requis',
            'password.regex' => 'Min 6, 1 majuscule, 1 minuscule, 1 chiffre',

            'gender.required' => 'Sélectionnez un genre',
            'gender.in' => 'Sélectionnez un genre',

            'birthday.required' => 'Date de naissance requise',
            'birthday.date' => 'Date de naissance invalide',
            'birthday.before_or_equal' => 'Vous devez avoir au moins 16 ans',

            'country.required' => 'Pays requis',
            'country.min' => 'Pays requis',
            'city.required' => 'Ville requise',
            'city.min' => 'Ville requise',
        ];
    }
}


