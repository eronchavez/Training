<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Log in</title>
</head>
<body>  
    @error('error')
    <p style="color:red"> {{$message}}</p>
        
    @enderror
    <form action="{{ url ('login')}}" method="POST">
        @csrf
        <label for="password">Password: </label>
        <input type="password" name="password">
        <input type="submit">
    </form>
    
</body>
</html>