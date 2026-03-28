<x-layout>

    <form action="{{ url('/companies/' . $company->id . '/update') }}" method="POST">
        @csrf
        @method('put')

            <label for="name">Name: </label>
            <input type="text" name="name">
            @error('name')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="address">address: </label>
            <input type="text" name="address">
            @error('address')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>
        
        <div>
            <label for="telephone">Telephone: </label>
            <input type="text" name="telephone">
            @error('telephone')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

          <div>
            <label for="email">Email: </label>
            <input type="email" name="email">
            @error('email')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="owner_name">Owner Name: </label>
            <input type="text" name="owner_name">
            @error('owner_name')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="owner_mobile">Owner Mobile: </label>
            <input type="text" name="owner_mobile">
            @error('owner_mobile')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

             <div>
            <label for="owner_email">Owner Email: </label>
            <input type="email" name="owner_email">
            @error('owner_email')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>


         <div>
            <label for="contact_name">Contact Name: </label>
            <input type="text" name="contact_name">
            @error('contact_name')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

        <div>
            <label for="contact_mobile">Conctact  Mobile: </label>
            <input type="text" name="contact_mobile">
            @error('contact_mobile')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

             <div>
            <label for="contact_email">Contact Email: </label>
            <input type="email" name="contact_email">
            @error('contact_email')
                <p style="color: red">{{ $message }}</p>
            @enderror
        </div>

        <input type="submit">

    </form>
</x-layout>