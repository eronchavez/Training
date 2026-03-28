<x-layout>


    <h2>Products</h2>

     @if (session('success'))
        <p>{{ session('success') }}</p>
    @endif

    <a href="{{ url('/products/new') }}">Add New Product</a>

   

    @foreach ($products as $product )
        <p><a href="{{ url ('/products/' . $product->gtin) }}">{{ $product->name }}</a></p>
        <p>{{ $product->gtin }}</p>
        
    @endforeach
    
  
</x-layout>