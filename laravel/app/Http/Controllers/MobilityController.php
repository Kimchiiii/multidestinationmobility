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
     * Real Laravel User Registration (Name, Email, Password + Confirmed; no Passport required).
     */
    public function register(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'student',
            'university_abbr' => null,
            'passport_no' => null,
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('mobility.index');
    }

    /**
     * CUPT Super Admin: Role & University Assignment Page.
     */
    public function roleSettings(): View
    {
        abort_unless(Auth::check() && Auth::user()->role === 'cupt_admin', 403, 'CUPT Super Admin access only.');

        $users = User::orderByDesc('created_at')->get();
        $uniPath = public_path('data/cupt_universities.json');
        $universities = file_exists($uniPath) ? json_decode(file_get_contents($uniPath), true) : [];

        return view('admin_roles', compact('users', 'universities'));
    }

    /**
     * CUPT Super Admin: Update a user's role & assigned university.
     */
    public function updateUserRole(Request $request, int $id): RedirectResponse
    {
        abort_unless(Auth::check() && Auth::user()->role === 'cupt_admin', 403, 'CUPT Super Admin access only.');

        $validated = $request->validate([
            'role' => ['required', 'in:student,uni_admin,cupt_admin'],
            'university_abbr' => ['nullable', 'string', 'max:32'],
        ]);

        $user = User::findOrFail($id);
        $user->update([
            'role' => $validated['role'],
            'university_abbr' => $validated['university_abbr'] ?: null,
        ]);

        return back()->with('status', "Updated {$user->name} ({$user->email}) to {$validated['role']}" . ($validated['university_abbr'] ? " • {$validated['university_abbr']}" : '') . '.');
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
