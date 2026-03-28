<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Login</title>
</head>
<body>
    <header>
        <h1>Log IN</h1>
    </header>
    <main>
        @error('error')
            <p style="color:red">{{ $message }}</p>
        @enderror
        <form action="{{ url('/login') }}" method="POST">
            @csrf
            <label for="password">Password: </label>
            <input type="password" name="password">
            <input type="submit">
        </form>
    </main>
    
</body>
</html>