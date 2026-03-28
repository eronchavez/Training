<x-layout>

    <h2>Manage Companies</h2>
        @if (session('success'))
            <p>{{ session('success') }}</p>
        @endif
    <a href="{{ url('companies/new')}}"> Add new company</a>
    <h3>Active Companies: </h3> <br>
    @foreach ($companies as $company )
        @if ($company->is_active)
        
             <a href="{{ url('/companies/' . $company->id ) }}"> <p>Company Name: {{$company->name}}</p></a>
             <p>Company  Address :{{$company->address}}</p>
             <p>Company Email: {{$company->email}}</p>
          
        @endif
    @endforeach
    <hr>
    <h3>Inactive Companies: </h3> <br>
    @foreach ($companies as $company )
        @if (!$company->is_active)
        
             <p><strong>Company Name : </strong>{{$company->name}}</p>
             <p>Company  Address :{{$company->address}}</p>
             <p>Company Email: {{$company->email}}</p>
        
        @endif
    @endforeach

</x-layout>
