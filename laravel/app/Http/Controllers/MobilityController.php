<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\View\View;

class MobilityController extends Controller
{
    public function index(): View
    {
        return view('mobility');
    }

    public function auth(): View
    {
        return view('auth');
    }

    /**
     * Real Laravel Session Login (Email + Password).
     */
    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (Auth::attempt($credentials, true)) {
            $request->session()->regenerate();
            return redirect()->intended(route('mobility.index'));
        }

        return back()
            ->withErrors(['email' => 'Invalid email or password.'])
            ->withInput($request->only('email'));
    }

    /**
     * Real Laravel Student Registration (Name, Passport No., Email, Password + Confirmed).
     */
    public function register(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'passport_no' => ['required', 'string', 'max:64'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'passport_no' => $validated['passport_no'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'student',
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('mobility.index');
    }

    /**
     * Real Laravel Logout.
     */
    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    public function apiPrograms(): JsonResponse
    {
        $path = public_path('data/cupt_programs_enhanced.json');
        $data = file_exists($path) ? json_decode(file_get_contents($path), true) : [];
        return response()->json($data);
    }

    public function apiUniversities(): JsonResponse
    {
        $path = public_path('data/cupt_universities.json');
        $data = file_exists($path) ? json_decode(file_get_contents($path), true) : [];
        return response()->json($data);
    }

    public function apiAlumni(): JsonResponse
    {
        $path = public_path('data/alumni.json');
        $data = file_exists($path) ? json_decode(file_get_contents($path), true) : [];
        return response()->json($data);
    }
}
