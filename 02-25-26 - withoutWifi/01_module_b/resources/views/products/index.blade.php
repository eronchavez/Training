<x-layout>

    <h1>List Of Products</h1>
    @foreach ($products as $product )
        <h2><a href="{{ url('/products/' . $product->gtin ) }}"> {{ $product->name }}</a></h2>
        <p>{{ $product->french_name }}</p>
         <p>{{ $product->gtin }}</p>
         <p>{{ $product->description }}</p>
         <p>{{ $product->french_description }}</p>
         <p>{{ $product->brand }}</p>
         <p>{{ $product->country }}</p>
         <p>{{ $product->gross_weight }}</p>
         <p>{{ $product->net_weight }}</p>
         <p>{{ $product->weight_unit }}</p>
        <hr>
    @endforeach
</x-layout>