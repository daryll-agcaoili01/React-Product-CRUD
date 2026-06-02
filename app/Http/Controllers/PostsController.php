<?php

namespace App\Http\Controllers;

use App\Models\Posts;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PostsController extends Controller
{
    //
    public function index(Request $req){
        $posts = $req->user()->posts()->latest()->get();
        // return $posts;
        return Inertia::render('Dashboard',[
            'data' =>$posts,
        ]);
    }

}
