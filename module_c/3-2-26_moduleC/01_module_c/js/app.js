const API_BASE = "http://localhost/module_c_api.php";


// Object
const state = {
    history: [],
    current: "carparks",
    userLocation: null,
    settings: {
        carparksSorting: "Alphabetical"
    }

};


const titleMap = {
    carparks: "Carparks",
    events: "Events",
    weather: "Weather",
    travel: "Travel Planner",
    settings: "Settings"
};


const main = document.getElementById("main");
const backBtn = document.getElementById("backBtn");
const viewTitle = document.getElementById("viewTitle");
const navButtons = document.querySelectorAll(".buttons");   


function setActiveNav(view){
    navButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === view);
    })
}


function setHeader(view)
{
    viewTitle.textContent = titleMap[view] ?? "Carparks";
    backBtn.disabled = state.history.length === 0;

}

function pushView(view)
{
    if(view === state.current) return;
    state.history.push(state.current);
    state.current = view;
    render();

}
// Load settings from localStorage
function loadSettings() {
    const saved = localStorage.getItem("settings");
    if (saved) {
        state.settings = JSON.parse(saved);
    } 
}

// Save settings to localStorage
function saveSettings() {
    localStorage.setItem("settings", JSON.stringify(state.settings));
}


// document.querySelectorAll('input[name="carparkSorting"]').forEach(input => {
//     input.addEventListener("change", (e) => {
//         state.settings.carparksSorting = e.target.value;
//         saveSettings();
//     });
// }

// );

navButtons.forEach(btn => {
    btn.addEventListener("click", () => pushView(btn.dataset.view));

})



async function renderCarparks()
{
    // main.innerHTML = "<p> Loading carpark ... </p>";
    const res = await fetch(API_BASE + "/carparks.json");
    const data = await res.json();

    const carparks = Object.entries(data).map(([name,details]) => ({
        name: name,
        availableSpaces: details.availableSpaces,
        latitude: details.latitude,
        longitude: details.longitude,
        location: details.location,
        distance: state.userLocation ? getDistanceFromLatLonInKm(state.userLocation.latitude, state.userLocation.longitude , details.latitude , details.longitude) : 0 
    }));

    console.log(carparks);

    if(state.settings.carparksSorting === "Alphabetical" ){
        carparks.sort((a,b) => a.name.localeCompare(b.name));

    }else if(state.settings.carparksSorting === "Distance"){
        carparks.sort((a,b) => a.distance - b.distance);
    }

    main.innerHTML = `
    ${
        carparks.map(carpark => `
            <div class="carParkCard">
                <h2> ${carpark.name} </h2> 
                <p> Available Space: ${carpark.availableSpaces}</p>
                <p> LocationL:  ${carpark.location}</p>
                <p> Distance:  ${carpark.distance}</p>
                <a href="#"> Pin to top </a>
            </div>
        `).join("")
    }
    `;
}

async function renderEvents()
{
    main.innerHTML = "<p> Loading events ... </p>";
}


async function renderWeather()
{
    main.innerHTML = "<p> Loading weather ... </p>";
}


async function renderPlanner()
{
    main.innerHTML = "<p> Loading planner ... </p>";
}


async function renderSettings()
{
    main.innerHTML = `<section> 
        <h3> Carpark Sorting</h3>
        <input type="radio" name="carparksSorting" value="Alphabetical" ${state.settings.carparksSorting === "Alphabetical" ? "checked" : 
            ""}>
        Alphabetical
        <input type="radio" name="carparksSorting" value="Distance" ${state.settings.carparksSorting === "Distance" ? "checked" : 
            ""} > 
        Distance
        </section>`;
        
        document.querySelectorAll('input[name=carparksSorting]').forEach(input => {
            input.addEventListener("click", (e) => {
                console.log(e.target.value);
                state.settings.carparksSorting = e.target.value;
                saveSettings();
            });
        });

}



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
        case "travel":
            renderPlanner();
            break;
        case "settings":
            renderSettings();
    }
}


// Get user location from URL params or geolocation
function getUserLocation() {
    const params = new URLSearchParams(window.location.search);
    const lat = params.get("latitude");
    const lon = params.get("longitude");
    
    if (lat && lon) {
        state.userLocation = {
            latitude: parseFloat(lat),
            longitude: parseFloat(lon)
        };
        return Promise.resolve(state.userLocation);
    }
    
    // Try to get actual geolocation
    return new Promise((resolve) => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    state.userLocation = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    };
                    resolve(state.userLocation);
                },
                () => {
                    // Default to Lyon city center if geolocation fails
                    state.userLocation = {
                        latitude: 45.764043,
                        longitude: 4.835659
                    };
                    resolve(state.userLocation);
                }
            );
        } else {
            // Default location
            state.userLocation = {
                latitude: 45.764043,
                longitude: 4.835659
            };
            resolve(state.userLocation);
        }
    });
}

function getDistanceFromLatLonInKm(latitude1, longitude1, latitude2, longitude2) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(latitude2-latitude1);  // deg2rad below
    var dLon = deg2rad(longitude2-longitude1);
    var a =
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(deg2rad(latitude1)) * Math.cos(deg2rad(latitude2)) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI/180);
}








loadSettings();
getUserLocation().then(() => render());






