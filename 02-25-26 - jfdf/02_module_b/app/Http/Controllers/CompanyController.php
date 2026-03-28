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
        $companies = Company::all();

        return view('companies.index',compact('companies'));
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
    public function store(Request $request)
    {
        //
        $request->validate([
            'company_name' => 'required',
            'company_address' => 'required',
            'company_telephone' => 'required',
            'company_email' => 'required',
            'owner_name' => 'required',
            'owner_mobile' => 'required',
            'owner_email' => 'required',
            'contact_name' => 'required',
            'contact_mobile' => 'required',
            'contact_email' => 'required',

        ]);

        $company = new Company();

        $company->name = $request->company_name;
        $company->address = $request->company_address;
        $company->telephone = $request->company_telephone;
        $company->email = $request->company_email;

        $owner = new Owner();
        $owner->name = $request->owner_name;
        $owner->mobile = $request->owner_mobile;
        $owner->email = $request->owner_mobile;
        $owner->save();

        $contact = new Contact();
        $contact->name = $request->owner_name;
        $contact->mobile = $request->owner_mobile;
        $contact->email = $request->owner_mobile;
        $contact->save();

        $company->owner_id = $owner->id;
        $company->contact_id = $contact->id;

        $company->save();

        return redirect('companies')->with('success', "Company successfully created.");

    }

    /**
     * Display the specified resource.
     */
    public function show(Company $company)
    {
        //
        return view('companies.show',compact('company'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Company $company)
    {
        return view('companies.edit', compact('company'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Company $company)
    {
        //
         $request->validate([
            'company_name' => 'required',
            'company_address' => 'required',
            'company_telephone' => 'required',
            'company_email' => 'required',
            'owner_name' => 'required',
            'owner_mobile' => 'required',
            'owner_email' => 'required',
            'contact_name' => 'required',
            'contact_mobile' => 'required',
            'contact_email' => 'required',

        ]);

        

        $company->name = $request->company_name;
        $company->address = $request->company_address;
        $company->telephone = $request->company_telephone;
        $company->email = $request->company_email;

        
        $owner = $company->owner;
        $owner->name = $request->owner_name;
        $owner->mobile = $request->owner_mobile;
        $owner->email = $request->owner_mobile;
        $owner->save();

        $contact = $company->contact;
        $contact->name = $request->owner_name;
        $contact->mobile = $request->owner_mobile;
        $contact->email = $request->owner_mobile;
        $contact->save();

        $company->owner_id = $owner->id;
        $company->contact_id = $contact->id;

        $company->save();

        return redirect('companies')->with('success', "Company successfully updated.");
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function deactivate(Company $company)
    {
        $company->is_active = 0;
        $company->save();

        $company->products()->update(['is_hidden' => 1]);
        return redirect()->back()->with('success', "Company successfully deactivated.");
    }
}
