<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    protected $fillable = [
        'question',
        'options',
        'answer',
        'category',
    ];

    protected $casts = [
        'options' => 'array', // Automatically casts to/from array/JSON
    ];
}
