// API : 
const API_BASE = "https://localhost/module_c_api.php";

//Object: 
const state = {
    history: [] ,
    current: "carparks",
    userLocation: null,
    settings: {
        theme: "carparks",
        carparkSorting: "alpabetical"
    }

    
};


const titleMap = {
    carparks: "Carparks",
    events: "Events",
    weather: "Weather",
    planner: "Travel Planner",
    settings: "Settings"
};


const main = document.getElementById('mainContent');
const backBtn = document.getElementById('backBtn');
const viewTitle = document.getElementById('viewTitle');
const navButtons = document.querySelectorAll('.nav-btn');

function setActiveNav(view)
{
    navButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === view);
    });
}

function setHeader(view)
{
    viewTitle.textContent = titleMap[view] ?? "Carparks";
}

function pushView(view)
{
    if (view === state.current) return;
    state.history.push(state.current); // mapupunta yung state.current sa history ng array []
    state.current = view; 
    render();

}

navButtons.forEach(btn => {
    btn.addEventListener("click", () => pushView(btn.dataset.view)); // Ito yung na click ni user 
});


async function render()
{
    setActiveNav(state.current);
    setHeader(state.current);

    switch(state.current){
        case "carparks":
            renderCarparks();
            break;
        case "events":
            renderEvents();
            break;
        case "weather":
            renderWeather();
            break;
        case "planner":
            renderPlanner();
            break;
        case "settings":
            renderSettings();
    }
}

async function renderCarparks() {
    const res = await fetch(API_BASE + "/carparks.json");
    const data = await res.json();

    const carparks = Object.entries(data).map(([name, details]) => ({
        name,
        availableSpaces: details.availableSpaces,
        latitude: details.latitude,
        longitude: details.longitude,
        location: details.location
    }));

    main.innerHTML = carparks.map(c => `
        <div class="carpark-card">
            <h2>${c.name}</h2>
            <p>Available Spaces: ${c.availableSpaces}</p>
            <p>Location: ${c.location}</p>
            <a href="#">Pin to top</a>
        </div>
    `).join("");
}


async function renderEvents()
{
    main.innerHTML = "<p>Loading events...</p>";
}

async function renderWeather()
{
    main.innerHTML = "<p>Loading weather...</p>";
}

async function renderPlanner()
{
    main.innerHTML = "<p> Loading planner...</p>";
}

async function renderSettings()
{
    main.innerHTML = "<p>Loading settings...</p>";
}





render();