<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    //
    public function index()
    {
        $categories = Category::all();
        return view('categories.index',compact('categories'));
    }

    public function create()
    {
        return view('categories.create');
    }

    public function store(Request $req)
    {
          $validated = $req->validate([
            "name" => "required",
        ]);

        Category::create($validated);
        

        return redirect('categories')->with('success', "Category successfully Created");
    }

    public function edit(Category $category)
    {
        return view('categories.edit',compact('category'));
    }
    

    public function update(Request $req, Category $category)
    {
        $req->validate([
            "name" => 'required'
        ]);

        $category->name = $req->name;
        $category->save();

        return redirect('categories')->with('success','Successfully updated category');
    }   


    public function destroy(Category $category)
    {
        if($category->products()->exists())
            {
                return back()->with('error', 'Category cannot be deleted because it has products.');
            }

        $category->delete();

        

        return  back()->with('success', 'Category successfully deleted!');

    }

}
