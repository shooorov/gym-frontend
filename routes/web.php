<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home'); // This loads resources/js/Pages/Home.jsx
});

Route::get('/about', function () {
    return Inertia::render('About'); // This loads resources/js/Pages/About.jsx
});
