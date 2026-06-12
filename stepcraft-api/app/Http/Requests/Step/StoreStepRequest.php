<?php

namespace App\Http\Requests\Step;

use Illuminate\Foundation\Http\FormRequest;

class StoreStepRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'selector' => ['required', 'string', 'max:1000'],
            'content' => ['required', 'string', 'max:5000'],
            'order' => ['required', 'integer', 'min:1'],
        ];
    }
}
