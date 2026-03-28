const API_BASE = "http://localhost/module_c_api.php";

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
        beginningDate: "",
        endingDate: ""
    }

};

const titleMap = {

    carparks: "Carparks",
    events: "Events",
    weather: "Weather",
    travel: "Travel Planner",
    settings: "Settings"

};

const main = document.getElementById('mainContent');
const backBtn = document.getElementById('backBtn');
const viewTitle = document.getElementById('viewTitle');
const navButtons = document.querySelectorAll('.nav-btn');


navButtons.forEach(btn => {
    btn.addEventListener('click', () => pushView(btn.dataset.view));
});


function setActive(view)
{
    navButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === view);
    });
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

function loadSettings()
{
    const saved = localStorage.getItem("settings");
    if(saved)
    {
        state.settings = JSON.parse(saved);
    }

    const pinnedCarparks = localStorage.getItem("pinnedCarparks");

    if(pinnedCarparks)
    {
        state.pinnedCarparks = JSON.parse(pinnedCarparks);
    }
}

function savePinnedCarparks()
{
    localStorage.setItem("pinnedCarparks", JSON.stringify(state.pinnedCarparks));
}

function saveSettings()
{
    localStorage.setItem("settings", JSON.stringify(state.settings));

}

function togglePin(carparkName)
{
    const index = state.pinnedCarparks.indexOf(carparkName);
    if(index > -1)
    {
        // UNPIN
        state.pinnedCarparks.splice(index, 1);
    }else
    {
        // PIN
        state.pinnedCarparks.push(carparkName);
    }

    savePinnedCarparks();
    renderCarparks();

}


function getUserLocation() {
    const params = new URLSearchParams(window.location.search);
    const lat = params.get("latitude");
    const lon = params.get("longitude");

    // If lat/lon are in the URL, set them immediately
    if (lat && lon) {
        state.userLocation = {
            latitude: parseFloat(lat),
            longitude: parseFloat(lon)
        };
    }

    // Always return a Promise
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
                    
                    state.userLocation = {
                        latitude: 45.0000,
                        longitude: 23.2322
                    };
                    resolve(state.userLocation);
                }
            );
        } else {
     
            state.userLocation = {
                latitude: 45.0000,
                longitude: 23.2322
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


function deg2rad(deg)
{
    return deg * (Math.PI/180);
}

function focusedCarpark(carparkName)
{
    state.focusedCarpark = carparkName;
    state.history.push(state.current);
    renderCarparks();
    setHeader("carparks");

}


function goBack()
{
    if(state.history.length === 0) return;


    //If we're in a focused carpark view, unfocus :
    if(state.focusedCarpark)
    {
        state.focusedCarpark = null;
        state.history.pop();
        renderCarparks();
        return;
    }

    const previousView = state.history.pop();
    state.current = previousView;
    render();
}

backBtn.addEventListener("click", goBack);


function applyTheme()
{
    const theme = state.settings.theme;

    if(theme === "dark")
    {
        document.body.classList.add("dark-theme");
        document.body.classList.remove("light-theme");
    }else if (theme === "light")
    {
        document.body.classList.add("light-theme");
        document.body.classList.remove("dark-theme");
    }else if(theme === "system")
    {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        if(prefersDark)
        {
            document.body.classList.add("dark-theme");
            document.body.classList.remove("light-theme");
        }else{
            document.body.classList.add("light-theme");
            document.body.classList.remove("dark-theme");
        }
    }
}

async function render()
{
    setActive(state.current);
    setHeader(state.current);

    switch(state.current)
    {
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
            renderTravel();
            break;
        case "settings":
            renderSettings();

    }
}

async function renderCarparks()
{
    const res = await fetch(API_BASE + "/carparks.json");
    const data = await res.json();

     if(!state.userLocation)
    {
        await getUserLocation();
    }
    
    let carparks = Object.entries(data).map(([name,details]) => ({
        name: name,
        availableSpaces: details.availableSpaces,
        latitude: details.latitude,
        longitude: details.longitude,
        location: details.location,
        distance: state.userLocation ? getDistanceFromLatLonInKm(
            state.userLocation.latitude,
            state.userLocation.longitude,
            details.latitude,
            details.longitude
        ) : 0 ,
        isPinned: state.pinnedCarparks.includes(name)
    }));

   
    if(state.focusedCarpark)
    {
        const focused = carparks.find(c => c.name === state.focusedCarpark);
        if(focused) 
        {
            main.innerHTML = `
                <div class="carpark-card focused">
                    <h2>${focused.name}</h2>
                    <p>Available Spaces:${focused.availableSpaces}</p>
                    <p>Distance: ${focused.distance.toFixed(2)}km</p>
                </div>

            `;
        }
        return;
    }



    
    // separate pinned and unpinned carparks
    const pinnedCarparks = carparks.filter(c => c.isPinned);
    const unpinnedCarparks = carparks.filter(c => !c.isPinned);



    // Sort unpinned carparks based on settings
    if(state.settings.carparkSorting === "alphabetical")
    {
        unpinnedCarparks.sort((a,b) => a.name.localeCompare(b.name));

    }else if(state.settings.carparkSorting === "distance") 
    {
        unpinnedCarparks.sort((a,b) => a.distance - b.distance);
    }

    //Sort pinned carparks the same way

    if(state.settings.carparkSorting === "alphabetical")
    {
        pinnedCarparks.sort((a,b) => a.name.localeCompare(b.name));
    }else if (state.settings.carparkSorting === "distance")
    {
        pinnedCarparks.sort((a,b) => a.distance - b.distance);
    }

    //Combine pinned first, then unpinned 
    const sortedCarparks = [
        ...pinnedCarparks, ...unpinnedCarparks
    ];



        main.innerHTML = `
                ${sortedCarparks.map(c => `
                    <div class="carpark-card ${c.isPinned ? 'pinned' : ''}" data-carpark="${c.name}">
                        <h2>${c.name}</h2>
                        <p>Available Spaces: ${c.availableSpaces}</p>
                        <p>Location: ${c.location}</p>
                        ${state.settings.carparkSorting === "distance" ? 
                        `<p>Distance: ${c.distance.toFixed(2)}km </p>` : ''
                        }
                        <a href="#" class="pin-btn" data-carpark="${c.name}">
                            ${c.isPinned ? 'Unpin' : 'Pin to Top'}
                        </a>
                    </div>

                `).join("")}
        `;

    document.querySelectorAll('.pin-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const carparkName = e.target.dataset.carpark;
            togglePin(carparkName);
        });
    });

     //Add event listener for carpark card to focus
    document.querySelectorAll('.carpark-card').forEach(card => {
        card.addEventListener('click', (e) => {
            //dont focus if clicking the pin
            if(e.target.classList.contains('pin-btn')) return;
            const carparkName = card.dataset.carpark;
            state.focusedCarpark = carparkName;
            focusedCarpark(carparkName);
        });
    });


}
     


async function renderEvents()
{
    // main.innerHTML = "<p>Loading Events...";
    const res = await fetch(API_BASE + "/events.json");
    const data = await res.json();

    state.events = data.events;
    

 
        // Get current filter values from inputs (if they exist)
    const beginningDate = document.querySelector('input[name="beginning_date"]')?.value || '';
    const endingDate = document.querySelector('input[name="ending_date"]')?.value || '';

    

    let filteredEvents = state.events;

    if(beginningDate || endingDate)
    {
        filteredEvents = state.events.filter(event => {
            const eventDate = new Date(event.date);
            const beginDate = beginningDate ? new Date(beginningDate) : null;
            const endDate = endingDate ? new Date(endingDate): null;


            if(beginDate && endDate)
            {
                return eventDate >= beginDate && eventDate  <= endDate;
            }else if(beginDate)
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

            <p>Start Date: <input type="date" name="beginning_date" value="${state.eventFilters.beginningDate || ''}"></p>
            <p>End Date: <input type="date" name="ending_date" value="${state.eventFilters.endingDate || ''}"></p>
        </div>
        ${filteredEvents.length > 0 ? 
            filteredEvents.map(event => `
                <div class="events-card">
                    <h3>${event.title}</h3>
                    <img src="http://localhost${event.image}" alt="${event.title}" style="max-width: 100%; width:100%; height: auto;">
                    <p>${event.date}</p>
                </div> 
            `).join("") : 
            '<p>No events found for the selected date range.</p>'
        }
    `;



    document.querySelector('input[name="beginning_date"]').addEventListener('change', (e) => {
        state.eventFilters.beginningDate = e.target.value;
        renderEvents();
    });

    document.querySelector('input[name="ending_date"]').addEventListener('change', (e) => {
        state.eventFilters.endingDate = e.target.value;
        renderEvents();
    });
}

async function renderWeather()
{
    const res = await fetch(API_BASE + "/weather.json");
    const data = await res.json();

    const weatherHTML = await Promise.all(
        data.map(async weather => {
            const svgRes = await fetch(`images/${weather.status}.svg`);
            const svgText = await svgRes.text();

            return `
                <div class="weather-card">
                    <p> ${weather.date} </p>
                    <div class="weather-icon">
                        ${svgText}
                    </div>

                    <p>${weather.lower_temperature} - ${weather.upper_temperature}℃</p>
                    <p>${weather.status}</p>
                </div>
            `;
        })
    );

    main.innerHTML = `
        <div id="weatherContainer">
            ${weatherHTML.join("")}
        </div>
    
    `;
}

async function renderTravel()
{
    main.innerHTML = "<p>Loading Travel...";
}

async function renderSettings()
{
  
     main.innerHTML = `
       <section class="settings">
        <h3>Carpark Sorting</h3>
            <div>
                <div>
                    <input type="radio" name="carparkSorting" value="alphabetical" ${state.settings.carparkSorting === "alphabetical" ? "checked" : ""}> Alphabetical
                </div>
                <div>
                    <input type="radio" name="carparkSorting" value="distance" ${state.settings.carparkSorting === "distance" ? "checked" : ""}> Distance
                </div>
            </div>
    </section>

    <hr>

    


      <section class="settings">
            <h3>Theme</h3>
            <div>
                <div>
                    <input type="radio" name="theme" value="dark" ${state.settings.theme === "dark" ? "checked" : ""}> Dark
                </div>
                <div>
                    <input type="radio" name="theme" value="light" ${state.settings.theme === "light" ? "checked" : ""}> Light
                </div>
                <div>
                    <input type="radio" name="theme" value="system" ${state.settings.theme === "system" ? "checked" : ""}> System
                </div>
            </div>
    </section>
    <hr>


   `;


   document.querySelectorAll('input[name="carparkSorting"]').forEach(input => {
        input.addEventListener("click", (e) => {
            console.log("Carpark sorting changed to: ", e.target.value);
            state.settings.carparkSorting = e.target.value;
            saveSettings();
        });
   });


   document.querySelectorAll('input[name="theme"]').forEach(input => {
        input.addEventListener("change", (e) => {
            state.settings.theme = e.target.value;
            saveSettings();
            applyTheme();
        });

   });


}


loadSettings();
applyTheme();
getUserLocation().then(() => render());

