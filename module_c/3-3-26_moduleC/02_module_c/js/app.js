// API : 
const API_BASE = "http://localhost/module_c_api.php";

// Object State: 
const state = {
    history: [],
    current: "carparks",
    userLocation: null,
    settings: {
        theme: "system",
        carparkSorting: "alphabetical"
    },

    pinnedCarparks: [],
    focusedCarpark: null,
    events: [],
    eventFilters: {
        beginDate: "",
        endDate: ""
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


function setActiveNav(view) {
    navButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === view);
    });
}

function setHeader(view) {
    viewTitle.textContent = titleMap[view] ?? "Carparks";
}

function pushView(view) {
    if (view === state.current && !state.focusedCarpark) return;
    state.history.push(state.current);
    state.focusedCarpark = null; 
    state.current = view;
    render();
}

function goBack() {
    if (state.focusedCarpark) {
        state.focusedCarpark = null;
        render();
        return;
    }
    if (state.history.length > 0) {
        state.current = state.history.pop();
        render();
    }
}




main.addEventListener('click', (e) => {
    // Check if the user clicked the Pin Button
    if (e.target.classList.contains('pin-btn')) {
        e.preventDefault();
        e.stopPropagation(); // Stop the card focus from triggering

        const name = e.target.dataset.name;
        const index = state.pinnedCarparks.indexOf(name);
        
        if (index > -1) state.pinnedCarparks.splice(index, 1);
        else state.pinnedCarparks.push(name);
        
        savePinnedCarparks();
        renderCarparks(); 
        return;
    }

    const card = e.target.closest('.carpark-card');
    if (card && !state.focusedCarpark) {
        state.focusedCarpark = card.dataset.carpark;
        renderCarparks();
    }
});



function loadSettings() {
    const saved = localStorage.getItem("settings");
    if (saved) state.settings = JSON.parse(saved);
    const pinned = localStorage.getItem("pinnedCarparks");
    if (pinned) state.pinnedCarparks = JSON.parse(pinned);
}

function saveSettings() {
    localStorage.setItem("settings", JSON.stringify(state.settings));
}

function savePinnedCarparks() {
    localStorage.setItem("pinnedCarparks", JSON.stringify(state.pinnedCarparks));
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
                        latitude: 0.0000,
                        longitude: 0.000
                    };
                    resolve(state.userLocation);
                }
            );
        } else {
            // Default location
            state.userLocation = {
                latitude: 0.0000,
                longitude: 0.000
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

function deg2rad(deg) { return deg * (Math.PI / 180); }


async function renderCarparks() {
    // main.innerHTML = "<p>Loading carparks...</p>";
    
    try {
        const res = await fetch(API_BASE + "/carparks.json");
        const data = await res.json();

        if (!state.userLocation) await getUserLocation();

        let carparks = Object.entries(data).map(([name, details]) => ({
            name,
            ...details,
            distance: state.userLocation ? getDistanceFromLatLonInKm(
                state.userLocation.latitude, state.userLocation.longitude,
                details.latitude, details.longitude
            ) : 0,
            isPinned: state.pinnedCarparks.includes(name)
        }));

        // Detail View Logic
        if (state.focusedCarpark) {
            const focused = carparks.find(c => c.name === state.focusedCarpark);
            if (focused) {
                main.innerHTML = `
                    <div class="carpark-card focused">
                        <h2>${focused.name}</h2>
                        <p><strong>Available Spaces:</strong> ${focused.availableSpaces}</p>
                        <p><strong>Location:</strong> ${focused.location}</p>
                        <p><strong>Distance:</strong> ${focused.distance.toFixed(2)} km</p>
                        <button onclick="goBack()">Back to List</button>
                    </div>`;
                return;
            }
        }

        const sortFn = (a, b) => {
            if (state.settings.carparkSorting === "distance") return a.distance - b.distance;
            return a.name.localeCompare(b.name);
        };

        const sorted = [
            ...carparks.filter(c => c.isPinned).sort(sortFn),
            ...carparks.filter(c => !c.isPinned).sort(sortFn)
        ];

        
        main.innerHTML = sorted.map(c => `
            <div class="carpark-card ${c.isPinned ? 'pinned' : ''}" data-carpark="${c.name}">
                <h3>${c.name}</h3>
                <p>Spaces: ${c.availableSpaces}</p>
                <p>Location: ${c.location} </p>
                <p>Distance: ${c.distance.toFixed(2)} km</p>
                
                <a href="#" class="pin-btn" data-name="${c.name}">
                    ${c.isPinned ? 'Unpin' : 'Pin to Top'}
                </a>
            </div>
        `).join("");

    } catch (err) {
        main.innerHTML = "<p>Error loading data.</p>";
    }
}


async function renderEvents()
{
    const res = await fetch(API_BASE + "/events.json");
    const data = await res.json();

    state.events = data.events;

    const beginningDate = state.eventFilters.beginDate;
    const endingDate = state.eventFilters.endDate;

    let filteredEvents = state.events; //[]

    if(beginningDate || endingDate)
    {
        filteredEvents = state.events.filter(e => {
            const eventDate = new Date(e.date);
            const beginDate = beginningDate ? new Date(beginningDate) : null;
            const endDate = endingDate ? new Date(endingDate) : null;

            //   if(beginningDate && endingDate)
        
            // }    // {
            //     return e.date >= beginningDate && e.date <= endingDate;
            // }else if (beginningDate)
            // {
            //     return e.date >= beginningDate;
            // }else if(endingDate)
            // {
            //     return e.date <= endingDate;



            if(beginDate && endDate)
            {
                return eventDate >= beginDate && eventDate <= endDate;
            }else if (beginDate)
            {
                return eventDate >= beginDate;
            }else if(endDate)
            {
                return eventDate <= endDate;
            }

            return true;
        });
    }

    main.innerHTML = `
    
    <div>
        <p> Start Date: <input type="date" id="startDate" name="beginDate" value=${state.eventFilters.beginDate}> </p>
        <p> End Date: <input type="date" id="endDate" name="endDate" value="${state.eventFilters.endDate}"> </p>

    </div>

    <div>
        ${filteredEvents.map(e => `
            <h3> ${e.title} </h3>
            <img src=${e.image} alt="${e.title}">
            <p> ${e.date}</p>

            
            
            `).join("") }
    </div>
    
    `;


    document.getElementById("startDate").addEventListener("change", e => {
        state.eventFilters.beginDate = e.target.value;
        renderEvents();
    });

    document.getElementById("endDate").addEventListener("change", e => {
        state.eventFilters.endDate = e.target.value;
        renderEvents();
    });

}


async function renderWeather()
{
    const res = await fetch(API_BASE + "/weather.json");
    const data = await res.json();

    const weatherHTML = await Promise.all(
        data.map (async e => 
           {
                 const svgRes = await fetch(`images/${e.status}.svg`)
                 const svgText = await svgRes.text();

                 return `<div class="weather-cards"> 
           
                 <h2>${e.date}</h2>
                 ${svgText}
                 <p> ${e.lower_temperature} - ${e.upper_temperature}℃</p>
                 <p>${e.status}</p>
           
            </div>`
           }
        )
    );
    main.innerHTML = `
        <div id="weather-container"> 
            ${weatherHTML.join("")}
        </div>
    
    `
    // main.innerHTML = `
    //     <div id="weather-container"> 
    //     ${data.map(e => 

    //        `
    //        <div class="weather-cards"> 
           
    //             <h2>${e.date}</h2>
    //             <p> ${e.lower_temperature} - ${e.upper_temperature}℃</p>
    //             <p>${e.status}</p>
           
    //        </div>

    //        `

    //     )}

    //     </div>
    
    // `
    
    
}




function renderSettings() {
    main.innerHTML = ` 
        <section class="settings">
            <h3>Carpark Sorting</h3>
            <label>
                <input type="radio" name="carparkSorting" value="alphabetical" 
                    ${state.settings.carparkSorting === "alphabetical" ? "checked" : ""}> Alphabetical
            </label><br>
            <label>
                <input type="radio" name="carparkSorting" value="distance" 
                    ${state.settings.carparkSorting === "distance" ? "checked" : ""}> Distance
            </label>
        </section>`;


    document.querySelectorAll('input[name=carparkSorting]').forEach(input => {
        input.addEventListener("change", (e) => {
            state.settings.carparkSorting = e.target.value;
            saveSettings();
        });
    });
}

async function renderPlanner()
{
    main.innerHTML = "hello world";
}

async function render() {
    setActiveNav(state.current);
    setHeader(state.current);

    switch (state.current) {
        case "carparks": renderCarparks(); break;
        case "settings": renderSettings(); break;
        case "events" : renderEvents(); break;
        case "planner" : renderPlanner(); break;
        case "weather" : renderWeather(); break;

        default: main.innerHTML = `<p>Loading ${state.current}...</p>`;
    }
}

/** --- INITIALIZATION --- **/

backBtn.addEventListener("click", goBack);
navButtons.forEach(btn => {
    btn.addEventListener("click", () => pushView(btn.dataset.view));
});

loadSettings();
getUserLocation().then(() => render());