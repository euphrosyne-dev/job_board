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
        return [
            'first_name' => ['sometimes', 'string', 'max:255'],
            'last_name' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'email', 'unique:people,email,' . $peopleId],
            'password' => ['sometimes', 'string', 'min:6'],
            'gender' => ['sometimes', 'in:MALE,FEMALE,UNDEFINED'],
            'birthday' => ['sometimes', 'date'],
            'country' => ['sometimes', 'string'],
            'city' => ['sometimes', 'string'],
            'phone' => ['sometimes', 'nullable', 'string'],
            'region' => ['sometimes', 'nullable', 'string'],
            'zip_code' => ['sometimes', 'nullable', 'string'],
        ];
    }
}


