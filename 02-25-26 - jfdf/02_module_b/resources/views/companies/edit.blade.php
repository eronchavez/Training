<x-layout>
    <h2>Edit {{$company->name}}</h2>
    @if (session('success'))
        <p>{{session('success')}}</p>
    @endif
    <form action="{{url ('/companies/' . $company->id . '/update')}}" method="POST">
        @csrf
        @method('PUT')
        <label for="company_name">Company Name: </label>
        <input type="text" id="company_name" name="company_name" value="{{$company->name}}"> <br>
        @error('company_name')
            <p>{{$message}}</p>
        @enderror
        <label for="company_address">Company Address: </label>
        <textarea type="text" id="company_address" name="company_address"row="10"> {{$company->address}} </textarea> <br>
        @error('company_address')
             <p>{{$message}}</p>
        @enderror
        <label for="company_telephone">Company Telephone: </label>
        <input type="text" id="company_telephone" name="company_telephone" value="{{$company->telephone}}"> <br>
        @error('company_telephone')
             <p>{{$message}}</p>
        @enderror

        <label for="company_email">Company Email: </label>
        <input type="text" id="company_email" name="company_email" value="{{$company->email}}"> <br>
        @error('company_email')
             <p>{{$message}}</p>
        @enderror

        <label for="owner_name">Owner Name: </label>
        <input type="text" id="owner_name" name="owner_name" value="{{$company->owner->name}}"><br>
        @error('owner_name')
             <p>{{$message}}</p>
        @enderror

         <label for="owner_mobile">Owner Mobile: </label>
        <input type="text" id="owner_mobile" name="owner_mobile" value="{{$company->owner->mobile}}"> <br>
        @error('owner_mobile')
            <p>{{$message}}</p>
        @enderror

        <label for="owner_email">Owner Email: </label>
        <input type="text" id="owner_email" name="owner_email" value="{{$company->owner->email}}"><br>
        @error('owner_email')
             <p>{{$message}}</p>
        @enderror

        
        <label for="contact_name">Contact Name: </label>
        <input type="text" id="contact_name" name="contact_name" value="{{$company->contact->name}}"> <br>
        @error('contact_name')
             <p>{{$message}}</p>
        @enderror

        <label for="contact_mobile">Contact Mobile: </label>
        <input type="text" id="contact_mobile" name="contact_mobile" value="{{$company->contact->mobile}}"> <br>
        @error('contact_mobile')
             <p>{{$message}}</p>
        @enderror

         <label for="contact_email">Contact Email: </label>
        <input type="text" id="contact_email" name="contact_email" value="{{$company->contact->email}}"> <br>
        @error('contact_email')
             <p>{{$message}}</p>
        @enderror

        <input type="submit" value="Update Company">
    </form>


</x-layout>