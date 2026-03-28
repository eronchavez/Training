<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Products</title>
</head>
<body>

   <form action="{{ url('publicProducts') }}" method="GET">

    <select name="company_id">
        <option value="">All Companies</option>
        @foreach ($companies as $company)
            <option value="{{ $company->id }}"
                {{ request('company_id') == $company->id ? 'selected' : '' }}>
                {{ $company->name }}
            </option>
        @endforeach
    </select>

    <select name="category_id">
        <option value="">All Categories</option>
        @foreach ($categories as $category)
            <option value="{{ $category->id }}"
                {{ request('category_id') == $category->id ? 'selected' : '' }}>
                {{ $category->name }}
            </option>
        @endforeach
    </select>

    <button type="submit">Filter</button>
</form>
   
        
        @foreach ($products as $product )
            <p>{{$product->name}}</p>
        @endforeach
   

    
        




 
    
</body>
</html>