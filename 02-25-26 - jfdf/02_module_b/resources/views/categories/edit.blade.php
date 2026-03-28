<x-layout>

    <form action="{{ url('/categories/' . $category->id . '/update') }}" method="POST">
        @csrf
        @method('put')
        
        <label for="name">NAME: </label>
        <input type="text" name="name" value="{{ $category->name }}">
        <input type="submit">


    </form>

</x-layout>