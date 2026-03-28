const API_BASE = "http://localhost/module_c_api.php";

const state = {
  history: [],
  current: "carparks",
  userLocation: null,
  settings: {
    theme: "system",
    carparkSorting: "alphabetical",
  },
};

const titleMap = {
  carparks: "Carparks",
  events: "Events",
  weather: "Weather",
  travel: "Travel",
  settings: "Settings",
};

const main = document.getElementById("mainContent");
const viewTitle = document.getElementById("viewTitle");
const backBtn = document.getElementById("backBtn");
const navButtons = document.querySelectorAll(".nav-btn");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    pushView(btn.dataset.view);
  });
});

function setActive(view) {
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });
}

function setHeader(view) {
  viewTitle.textContent = titleMap[view] ?? "Carparks";
  backBtn.disabled = state.history.length === 0;
}

function pushView(view) {
  if (state.current === view) return;

  state.history.push(state.current);
  state.current = view;
  render();
}

function loadSettings() {
  const saved = localStorage.getItem("settings");

  if (saved) {
    state.settings = JSON.parse(saved);
  }
}

function saveSettings() {
  localStorage.setItem("settings", JSON.stringify(state.settings));
}

function getUserLocation() {
  const params = new URLSearchParams(window.location.search);
  const lat = params.get("latitude");
  const lon = params.get("longitude");

  if (lat && lon) {
    state.userLocation = {
      latitude: parseFloat(lat),
      longitude: parseFloat(lon),
    };

    return Promise.resolve(state.userLocation);
  }

  return Promise((resolve) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          state.userLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };
        },
        () => {
          state.userLocation = {
            latitude: 45.23232,
            longitude: 45.23211,
          };
          resolve(state.userLocation);
        },
      );
    } else {
      state.userLocation = {
        latitude: 45.23232,
        longitude: 45.23211,
      };
      resolve(state.userLocation);
    }
  });


}

function getDistanceFromLatLonInKm(
  latitude1,
  longitude1,
  latitude2,
  longitude2,
) {
  var R = 6371; // Radius of the earth in km
  var dLat = deg2rad(latitude2 - latitude1); // deg2rad below
  var dLon = deg2rad(longitude2 - longitude1);
  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(latitude1)) *
      Math.cos(deg2rad(latitude2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

async function render() {
  setActive(state.current);
  setHeader(state.current);

  switch (state.current) {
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

async function renderCarparks() {
  const res = await fetch(API_BASE + "/carparks.json");
  const data = await res.json();

  const carparks = Object.entries(data).map(([name, details]) => ({
    name: name,
    availableSpaces: details.availableSpaces,
    location: details.location,
    latitude: details.latitude,
    longitude: details.longitude,
  }));

  main.innerHTML = `
        ${carparks
          .map(
            (c) => `
            <div class="carpark-card">
                <h2>${c.name}</h2>
                <p>Available Spaces: ${c.availableSpaces}</p>
                <p>Location: ${c.location}</p>
                <a href="#">Pin to Top </a>
            </div>
            
        `,
          )
          .join("")}
    
    `;
}
async function renderEvents() {
  main.innerHTML = `
        <p>Loading events...</p>
    
    `;
}
async function renderWeather() {
  main.innerHTML = `
        <p>Loading weather...</p>
    
    `;
}
async function renderTravel() {
  main.innerHTML = `
        <p>Loading travel...</p>
    
    `;
}
async function renderSettings() {
  main.innerHTML = `
        <section>
            <h2>Carpark Sorting</h2>

            <div>
                <div> 
                    <input type="radio" name="carparkSorting" value="alphabetical"
                    ${state.settings.carparkSorting === "alphabetical" ? "checked" : ""}>Alphabetical
                </div>
                <div> 
                      <input type="radio" name="carparkSorting" value="distance" 
                       ${state.settings.carparkSorting === "distance" ? "checked" : ""}>Distance
                </div>
            </div>

        </section>
    `;

  document.querySelectorAll('input[name="carparkSorting"]').forEach((input) => {
    input.addEventListener("click", (e) => {
      console.log("Carpark Sorting changed to: ", e.target.value);
      state.settings.carparkSorting = e.target.value;
      saveSettings();
    });
  });
}

loadSettings();
render();
