<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Management System</title>
</head>
<body>
    <header>
        <nav>
            <h1>Product Management System</h1>
            <ul>
                <li><a href="{{url ('companies')}}"> Companies</a></li>
                <li><a href="{{url ('products')}}"> Product</a></li>
                <li><a href="#" onclick="event.preventDefault();document.getElementById('logoutForm').submit()">Logout</a></li>
                <li> <a href="{{ url('categories') }}">Categories</a></li>
            </ul>
            <form action="{{ url ('logout')}}" method="POST" id="logoutForm">
                @csrf
            </form>
        </nav>
    </header>

    <main>
        {{ $slot }}
    </main>
    
</body>
</html>