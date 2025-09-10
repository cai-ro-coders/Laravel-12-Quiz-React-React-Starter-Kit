<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Question;

class HomeController extends Controller
{
    public function get_home_data()
    {
        //$question = Question::latest()->get();
        $question = Question::where('category', "Programming")->latest()->get();
        return Inertia::render('quiz', [
            'questionsitems' => $question,
        ]);

        #return Inertia::render('quiz');
    }
}
