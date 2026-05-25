<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DemoRequest;
use Illuminate\Http\Request;

class DemoController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'message' => 'nullable|string|max:2000',
        ]);

        DemoRequest::create($request->only('name', 'email', 'company', 'message'));

        return response()->json([
            'message' => 'Demo request received! Our team will reach out within 24 hours.',
        ], 201);
    }
}
