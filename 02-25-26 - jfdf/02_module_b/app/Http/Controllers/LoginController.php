<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use function Pest\Laravel\session;

class LoginController extends Controller
{
    //
    public function login(Request $req)
    {
        $cred = [
            "email" => "admintest@gmail.com",
            "password" => $req->password,
        ];

        if(Auth::attempt($cred)){
            return redirect('companies');
        }else {
            return redirect()->back()->withErrors([
                'error' => 'Invalid Password'
            ]);
        }
    }

    public function logout(Request $req)
    {
        Auth::logout();
        $req->session()->invalidate();
        $req->session()->regenerateToken();
        
        return redirect('login');

        
    }
}
