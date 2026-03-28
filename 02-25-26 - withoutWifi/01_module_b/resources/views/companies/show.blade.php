<x-layout>


    <a href="{{ url('companies/'. $company->id .'/edit') }}"> EDIT </a> | 
    <a href="{{ url('companies/' . $company->id . '/deactivate') }}"> Deactivate</a> |
    <form action="{{ url(('/companies/') . $company->id . '/delete') }}" method="POST">
        @csrf
        @method('delete')

        <input type="submit" value="Delete">
    </form>

     <p>{{ $company->name }}</p>
     <p>{{ $company->email }}</p>
     <p> {{ $company->address }}</p>
     <p>{{ $company->telephone }}</p>
     <p>{{ $company->owner->name }}</p>
     <p>{{ $company->owner->email }}</p>
     <p> {{ $company->owner->mobile }}</p>
      <p>{{ $company->contact->name }}</p>
     <p>{{ $company->contact->email }}</p>
     <p> {{ $company->contact->mobile }}</p>
    
   

    @foreach ($company->products as $product )
        <p>{{ $product->name }}</p>
        <p>{{ $product->gtin }}</p>
        <hr>
        
    @endforeach
  

</x-layout>
