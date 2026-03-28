<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Company;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        $products = Product::all();
       
        return view('products.index',compact('products'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //

        $companies = Company::where('is_active',1)->get();

        $categories = Category::all();
        
        return view('products.create', compact('companies', 'categories'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $req)
    {
        //
        $req->validate([
            "name" => "required",
            "french_name" => "required",
            "gtin" => "required | min:13 | max:14 | unique:products,gtin",
            "description" => "required",
            "french_description" => "required",
            "brand" => "required",
            "category_id" => "required",
            "country" => "required",
            "gross_weight" => "required",
            "net_weight" => "required",
            "weight_unit" => "required",
            "company_id" => "required | exists:companies,id",
            "image" => 'nullable|image|mimes: jpeg,png,jpg,gif,svg,|max:2048'       

        ]);

        $product = Product::create($req->all());

        // if($req->hasFile('image')) {
        //     $imageName = time() . '.' .$req->image->extention(); //10:10:10.image.jpg
        //     $req->image->move(public_path('images'), $imageName);
        //     $req->merge(['image' => $imageName]);
        //     $product->image = $imageName;
        //     $product->save();

        // }

        return redirect('products')->with('success', "Product successfully created!");
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        //
        return view('products.show', compact('product'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        //
        $product->delete();

        return redirect()->back()->with("success", "Product successfully deleted.");
    }

    public function updateImage(Request $req, Product $product)
    {
        $req->validate([
            "image" => "required | image | mimes: png,jpg,jpeg,svg,gif | max:2048",
        ]);

        if($req->hasFile('image')) {
            $imageName = time() . '.' .$req->image->extension(); //10:10:10.image.jpg
            $req->image->move(public_path('images'), $imageName);
            $req->merge(['image' => $imageName]);
            $product->image = $imageName;
            $product->save();

        }

        return redirect()->back()->with('success', "Product image successfully updated.");

    }


    public function removeImage(Product $product)
    {
        if($product->image)
            {
                $imagePath = public_path('images/' . $product->image);
                if(file_exists($imagePath)){
                    unlink($imagePath);
                }
            }

            $product->image = null;
            $product->save();


            return redirect()->back()->with('success', "Image successfully removed.");
    }

    public function hideProduct(Product $product)
    {
        $product->is_hidden = true;
        $product->save();

        return redirect()->back()->with('success', "product successfully hidden");
    }

    public function publicProduct(Request $request , Product $products)
    {
        $query = Product::where('hidden', 0);

        if ($request->company_id) {
            $query->where('company_id', $request->company_id);
        }

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        $products = $query->get();

    
        $companies = Company::all();
        $categories = Category::all();

        return view('publicProduct.index',compact('products','companies','categories'));
    }


    public function getProductsJson(Request $req)
    {
        $query = $req->input('query');
        $productQuery = Product::where('is_hidden', 0);

        if($query)
            {
                $productQuery->where(function($p) use ($query){
                    $p->where('name' ,'like' , '%' . $query . '%')
                    ->orWhere('french_name', 'like' , '%' . $query . '%')
                    ->orWhere('description', 'like', '%' . $query . '%')
                    ->orWhere('french_description', 'like' . $query . '%');
                });
            }

            $products = $productQuery->paginate(10);

            return response()->json([
                'data' => $products->map(function($product){
                    return [
                        'name' => [
                            'en' => $product->name,
                            'fr' => $product->french_name
                        ],

                        'description' => [
                            'en' => $product->description,
                            'fr' => $product->french_description
                        ],

                        'gtin' => $product->gtin,
                        'brand' => $product->brand,
                        'category' => $product->category,

                        'weight' => [
                            'gross' => $product->gross_weight,
                            'net' => $product->net_weight,
                            'unit' => $product->weight_unit 
                        ], 

                        'company' => [
                            "name" => $product->company->name,
                            "address" => $product->company->address,
                            "telephone" => $product->company->telephone,
                            "email" => $product->company->email,

                        ],

                        'contact' => [
                            "name" => $product->company->contact->name,
                            "mobile" => $product->company->contact->mobile,
                            "email" => $product->company->contact->email
                        ],

                         'owner' => [
                            "name" => $product->company->owner->name,
                            "mobile" => $product->company->owner->mobile,
                            "email" => $product->company->owner->email
                        ]


                    ];
                }),

                'pagination' => [
                    "current_page" => $products->currentPage(),
                    "total_pages" => $products->lastPage(),
                    "per_page" => $products->perPage(),
                    "next_page_url" => $products->nextPageUrl(),
                    "prev_page_url" => $products->previousPageUrl()
                ]
            ]);
    }


    public function getProductJson(Product $product)
    {
        if($product->is_hidden) abort(404);

        return response()->json([
            'name' => [
                            'en' => $product->name,
                            'fr' => $product->french_name
                        ],

                        'description' => [
                            'en' => $product->description,
                            'fr' => $product->french_description
                        ],

                        'gtin' => $product->gtin,
                        'brand' => $product->brand,
                        'category' => $product->category,

                        'weight' => [
                            'gross' => $product->gross_weight,
                            'net' => $product->net_weight,
                            'unit' => $product->weight_unit 
                        ], 

                        'company' => [
                            "name" => $product->company->name,
                            "address" => $product->company->address,
                            "telephone" => $product->company->telephone,
                            "email" => $product->company->email,

                        ],

                        'contact' => [
                            "name" => $product->company->contact->name,
                            "mobile" => $product->company->contact->mobile,
                            "email" => $product->company->contact->email
                        ],

                         'owner' => [
                            "name" => $product->company->owner->name,
                            "mobile" => $product->company->owner->mobile,
                            "email" => $product->company->owner->email
                        ]
        ]);
        
    }

}
