<x-layout>
    <form action="{{ url('/products/' . $product->gtin . '/updateImage') }}" enctype="multipart/form-data" method="POST">
        @csrf
        @method('put')
            <input type="file" name="image">
            <input type="submit" value="Change Image">
    </form>

    <form action="{{ url('/products/' . $product->gtin . '/removeImage') }}" method="POST">
        @csrf
        @method('put')

        <input type="submit" value="remove image" name="removeImage">
    </form>


    @if (!$product->is_hidden)
        <form action="{{ url('/products/' . $product->gtin . '/hideProduct') }}" method="POST">
            @csrf
            @method('put')

            <input type="submit" value="Hide Product">
        </form>
    @else
        <form action="{{ url('/products/' . $product->gtin . '/delete') }}" method="POST">
            @csrf
            @method('delete')

            <input type="submit" value="Delete Product">
        </form>

       @endif

    <h2>{{ $product->name }} {{ $product->is_hidden ? ('(hidden)') : '' }}</h2>
    <img src="{{ $product->image 
    ? asset('public/images/' . $product->image) 
    : asset('public/images/placeholder.jpg') }}" 
    alt="img" width="500px">


    <p>{{ $product->name }}</p>
    <p>{{ $product->french_name }}</p>
    <p>{{ $product->gtin }}</p>
    <p> {{ $product->description }}</p>
    <p>{{ $product->french_description }}</p>
    <p> {{ $product->brand }}</p>
    <p> {{ $product->country }}</p>
    <p>{{ $product->category->name }}</p>
    <p>{{ $product->gross_weight }}</p>
    <p> {{ $product->net_weight }}</p>
    <p> {{ $product->weight_unit }}</p> 
    <p> {{  $product->is_hidden }}</p>
    <p>{{ $product->company->name }}</p>

</x-layout>