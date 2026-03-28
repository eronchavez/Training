<x-layout>
    @if (session('success'))
        <p style="color: green">{{ session('success') }}</p>
    
    @endif

        <h2><a href="{{ url('companies/new') }}">Add new Company</a></h2>
    <h2>Active: </h2>
    @foreach ($companies as $company )
       @if ($company->is_active == '1')
            <h3><a href="{{ url('/companies/' . $company->id . '/show') }}">{{ $company->name }}</a></h3>
            <p>{{ $company->email }}</p>
            <p>{{ $company->address }}</p>
            <p>{{ $company->telephone }}</p>
        @endif

    @endforeach

    <h2>Inactive: </h2>
      @foreach ($companies as $company )
       @if (!$company->is_active == '1')
             <h3><a href="{{ url('/companies/' . $company->id . '/show') }}">{{ $company->name }}</a></h3>
            <p>{{ $company->email }}</p>
            <p>{{ $company->address }}</p>
            <p>{{ $company->telephone }}</p>
        @endif

    @endforeach
</x-layout>