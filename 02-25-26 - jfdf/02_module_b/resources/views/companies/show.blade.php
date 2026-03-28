<x-layout>
    <h2>{{$company->name}}</h2>
    <a href="{{ url('companies/' . $company->id . '/edit')}}">Edit</a>
    
    @if ($company->is_active)
        | <a href="#" onclick="event.preventDefault();document.getElementById('deactivateForm').submit()">Deactivate</a>
    @endif

    <form action="{{ url('companies/' . $company->id . '/deactivate') }}" method="POST" id="deactivateForm">@csrf</form>

    @if (session('success'))
        <p>{{session('success')}}</p>
    @endif

     <p>Address: {{$company->address}}</p>
     <p>Telephone: {{$company->telephone}}</p>
     <p>Email Address: {{$company->email}}</p>
     <h3>Owner</h3>
     <p>Name: {{$company->owner->name}}</p>
     <p>Mobile: {{$company->owner->mobile}}</p>
     <p>Email: {{$company->owner->email}}</p>
     <h3>Contact</h3>
     <p>Name: {{$company->contact->name}}</p>
     <p>Mobile: {{$company->contact->mobile}}</p>
     <p>Email: {{$company->contact->email}}</p>
     
     
    </table>
</x-layout>