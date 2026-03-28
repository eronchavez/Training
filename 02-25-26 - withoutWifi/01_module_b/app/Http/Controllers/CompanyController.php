<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\Contact;
use App\Models\Owner;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        $companies = Company::all();

        return view('companies.index', compact('companies'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //

        return view('companies.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $req)
    {
        //

      


        $req->validate([
            "name" => "required",
            "email" => "required | email",
            "address" => "required",
            "telephone" => "required",
            "owner_name" => "required",
            "owner_mobile" => "required",
            "owner_email" => "required | email",
            "contact_name" => "required",
            "contact_mobile" => "required",
            "contact_email" => "required | email"
            
        ]);

        
        $company = new Company();

        $company->name = $req->name;
        $company->email = $req->email;
        $company->address = $req->address;
        $company->telephone = $req->telephone;

        $owner = new Owner();
        $owner->name = $req->name;
        $owner->mobile = $req->owner_mobile;
        $owner->email = $req->email;
        $owner->save();


        $contact = new Contact();
        $contact->name = $req->name;
        $contact->mobile = $req->contact_mobile;
        $contact->email = $req->email;
        $contact->save();

        $company->contact_id = $contact->id;
        $company->owner_id = $owner->id;
        $company->save();

        return redirect('/companies')->with('success', 'Company created successfully!');



    }

    /**
     * Display the specified resource.
     */
    public function show(Company $company)
    {
        //
        return view('companies.show', compact('company'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Company $company)
    {   
        //
        return view('companies.edit',compact('company'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $req, Company $company)
    {
        //
         $req->validate([
            "name" => "required",
            "email" => "required | email",
            "address" => "required",
            "telephone" => "required",
            "owner_name" => "required",
            "owner_mobile" => "required",
            "owner_email" => "required | email",
            "contact_name" => "required",
            "contact_mobile" => "required",
            "contact_email" => "required | email"
            
        ]);

        $company = new Company();

        $company->name = $req->name;
        $company->email = $req->email;
        $company->address = $req->address;
        $company->telephone = $req->telephone;

        $owner = new Owner();
        $owner->name = $req->name;
        $owner->mobile = $req->owner_mobile;
        $owner->email = $req->email;
        $owner->save();


        $contact = new Contact();
        $contact->name = $req->name;
        $contact->mobile = $req->contact_mobile;
        $contact->email = $req->email;
        $contact->save();

        $company->contact_id = $contact->id;
        $company->owner_id = $owner->id;
        $company->save();

        return redirect('/companies')->with('success', 'Company updated successfully!');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Company $company)
    {
        //
        $company->delete();
        $company->save();
        return redirect('/companies')->with('success','Company Successfully deleted!');
    }

    public function deactivate(Company $company)
    {
        $company->is_active = 0;
        $company->products()->update(['is_hidden' => 1]); 
        $company->save();

        return redirect('/companies')->with('success', "Company successfully Deactivated.");
    }
}
