<x-layout>

    
    <form action="{{ url ('/categories/store') }}" method="POST">
        @csrf
        <label for="name">NAME</label>
        <input type="text" name="name">
        <input type="submit">
    </form>

</x-layout>