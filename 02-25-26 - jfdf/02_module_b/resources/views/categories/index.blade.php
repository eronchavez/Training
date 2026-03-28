<x-layout>
    @if (session('success'))
        <p>{{ session('success') }}</p>
    @endif

    @if (session('error'))
        <p>{{ $message }}</p>    
    @endif

    <a href="{{ url('categories/new') }}">Add new Category</a>
    @foreach ($categories as $category )
        <p>{{ $category->name }}</p>
        <button><a href="{{ url('/categories/' . $category->id . '/edit') }}">EDIT</a></button>
       <form action="{{ url('/categories/' . $category->id . '/destroy') }}" method="POST">
            @csrf
            @method('delete')

            <input type="submit" value="DELETE">

       </form>
    @endforeach
</x-layout>