<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePeopleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $peopleId = $this->user() ? $this->user()->id : null;
        $maxBirthday = now()->subYears(16)->toDateString();

        return [
            'first_name' => ['sometimes', 'string', 'min:2', 'max:255'],
            'last_name' => ['sometimes', 'string', 'min:2', 'max:255'],
            'email' => ['sometimes', 'email', 'unique:people,email,' . $peopleId],
            'password' => ['sometimes', 'string', 'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{6,}$/'],
            'gender' => ['sometimes', 'in:MALE,FEMALE,UNDEFINED'],
            'birthday' => ['sometimes', 'date', 'before_or_equal:' . $maxBirthday],
            'country' => ['sometimes', 'string', 'min:2'],
            'city' => ['sometimes', 'string', 'min:2'],
            'phone' => ['sometimes', 'nullable', 'regex:/^(?:\\+33|0)[1-9](?:[ .-]?\\d{2}){4}$/'],
            'region' => ['sometimes', 'nullable', 'string'],
            'zip_code' => ['sometimes', 'nullable', 'regex:/^\\d{5}$/'],
        ];
    }

    public function messages(): array
    {
        return [
            'first_name.min' => 'Prénom requis (min 2 caractères)',
            'last_name.min' => 'Nom requis (min 2 caractères)',
            'email.email' => 'Email invalide',
            'email.unique' => 'Email déjà utilisé',
            'password.regex' => 'Min 6, 1 majuscule, 1 minuscule, 1 chiffre',
            'gender.in' => 'Sélectionnez un genre',

            'birthday.date' => 'Date de naissance invalide',
            'birthday.before_or_equal' => 'Vous devez avoir au moins 16 ans',

            'country.min' => 'Pays requis',
            'city.min' => 'Ville requise',

            'phone.regex' => 'Téléphone invalide (FR)',
            'zip_code.regex' => 'Code postal invalide (5 chiffres)',
        ];
    }
}


