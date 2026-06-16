const NASA_API_KEY = "5Cd7jm6m5mEAMWTfYsGHRGcUcH5YfXresz6PQFas";

async function fetchAPOD(date = "") {
  const url = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}${date ? "&date=" + date : ""}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    document.getElementById("apod-loading").style.display = "none";
    document.getElementById("apod-image").src = data.url;
    document.getElementById("apod-title").textContent = data.title;
    document.getElementById("apod-explanation").textContent = data.explanation;
    document.getElementById("apod-date").textContent = "Astronomy Picture of the Day - " + data.date;
    document.getElementById("apod-date-detail").innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    document.getElementById("apod-date-info").textContent = data.date;
    document.getElementById("apod-media-type").textContent = data.media_type;
    document.getElementById("apod-copyright").textContent = data.copyright ? "© " + data.copyright : "© NASA";
  } catch (err) {
    console.error("NASA API Error:", err);
  }
}

document.getElementById("today-apod-btn").addEventListener("click", () => {
  fetchAPOD();
});

document.getElementById("load-date-btn").addEventListener("click", () => {
  const date = document.getElementById("apod-date-input").value;
  fetchAPOD(date);
});

fetchAPOD();

async function fetchLaunches() {
  try {
    const url = "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10&format=json";
    const response = await fetch(url);
    const data = await response.json();
    const launches = data.results;

    const featured = launches[0];
    document.getElementById("featured-launch").innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl p-8">
        <div class="flex items-center gap-3 mb-4">
          <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
            <i class="fas fa-star mr-1"></i> Featured Launch
          </span>
          <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
            ${featured.status.abbrev}
          </span>
        </div>
        <h3 class="text-3xl font-bold mb-3">${featured.name}</h3>
        <div class="flex gap-4 text-slate-400 mb-4">
          <span><i class="fas fa-building mr-2"></i>${featured.launch_service_provider?.name || "Unknown"}</span>
          <span><i class="fas fa-rocket mr-2"></i>${featured.rocket?.configuration?.name || "Unknown"}</span>
        </div>
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div class="bg-slate-900/50 rounded-xl p-4">
            <p class="text-xs text-slate-400 mb-1"><i class="fas fa-calendar mr-1"></i>Launch Date</p>
            <p class="font-semibold">${featured.net ? new Date(featured.net).toLocaleDateString() : "TBD"}</p>
          </div>
          <div class="bg-slate-900/50 rounded-xl p-4">
            <p class="text-xs text-slate-400 mb-1"><i class="fas fa-map-marker-alt mr-1"></i>Location</p>
            <p class="font-semibold">${featured.pad?.location?.name || "Unknown"}</p>
          </div>
        </div>
        <p class="text-slate-300">${featured.mission?.description || "No description available."}</p>
      </div>`;

    const grid = document.getElementById("launches-grid");
    grid.innerHTML = "";

    launches.slice(1).forEach((launch) => {
      const imageHTML = launch.image
        ? `<img src="${launch.image}" class="w-full h-full object-cover" alt="${launch.name}">`
        : `<i class="fas fa-rocket text-5xl text-slate-700"></i>`;

      grid.innerHTML += `
        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
          <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
            ${imageHTML}
            <div class="absolute top-3 right-3">
              <span class="px-3 py-1 bg-green-500/90 text-white rounded-full text-xs font-semibold">
                ${launch.status.abbrev}
              </span>
            </div>
          </div>
          <div class="p-5">
            <h4 class="font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">${launch.name}</h4>
            <p class="text-sm text-slate-400 mb-3"><i class="fas fa-building mr-1"></i>${launch.launch_service_provider?.name || "Unknown"}</p>
            <div class="space-y-2 text-sm">
              <div class="flex items-center gap-2">
                <i class="fas fa-calendar text-slate-500"></i>
                <span>${launch.net ? new Date(launch.net).toLocaleDateString() : "TBD"}</span>
              </div>
              <div class="flex items-center gap-2">
                <i class="fas fa-map-marker-alt text-slate-500"></i>
                <span>${launch.pad?.location?.name || "Unknown"}</span>
              </div>
            </div>
          </div>
        </div>`;
    });

    document.getElementById("launches-count").textContent = data.count + " Launches";

  } catch (err) {
    console.error("Launches API Error:", err);
  }
}

fetchLaunches();

const planetsData = {
  mercury: {
    englishName: "Mercury",
    bodyType: "Planet",
    semimajorAxis: 57909050,
    meanRadius: 2439.7,
    mass: { massValue: 3.3, massExponent: 23 },
    density: 5.427,
    sideralOrbit: 87.97,
    sideralRotation: 1407.6,
    moons: null,
    gravity: 3.7,
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient",
    perihelion: 46001200,
    aphelion: 69816900,
    eccentricity: 0.2056,
    inclination: 7.0,
    axialTilt: 0.034,
    escape: 4250
  },
  venus: {
    englishName: "Venus",
    bodyType: "Planet",
    semimajorAxis: 108208000,
    meanRadius: 6051.8,
    mass: { massValue: 4.867, massExponent: 24 },
    density: 5.243,
    sideralOrbit: 224.7,
    sideralRotation: -5832.5,
    moons: null,
    gravity: 8.87,
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient",
    perihelion: 107477000,
    aphelion: 108939000,
    eccentricity: 0.0067,
    inclination: 3.39,
    axialTilt: 177.36,
    escape: 10360
  },
  earth: {
    englishName: "Earth",
    bodyType: "Planet",
    semimajorAxis: 149598023,
    meanRadius: 6371,
    mass: { massValue: 5.972, massExponent: 24 },
    density: 5.514,
    sideralOrbit: 365.25,
    sideralRotation: 23.93,
    moons: [1],
    gravity: 9.8,
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient",
    perihelion: 147095000,
    aphelion: 152100000,
    eccentricity: 0.0167,
    inclination: 0.0,
    axialTilt: 23.44,
    escape: 11186
  },
  mars: {
    englishName: "Mars",
    bodyType: "Planet",
    semimajorAxis: 227939200,
    meanRadius: 3389.5,
    mass: { massValue: 6.39, massExponent: 23 },
    density: 3.933,
    sideralOrbit: 686.97,
    sideralRotation: 24.62,
    moons: [1, 2],
    gravity: 3.72,
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient",
    perihelion: 206650000,
    aphelion: 249261000,
    eccentricity: 0.0935,
    inclination: 1.85,
    axialTilt: 25.19,
    escape: 5030
  },
  jupiter: {
    englishName: "Jupiter",
    bodyType: "Planet",
    semimajorAxis: 778570000,
    meanRadius: 69911,
    mass: { massValue: 1.898, massExponent: 27 },
    density: 1.326,
    sideralOrbit: 4332.59,
    sideralRotation: 9.93,
    moons: new Array(95),
    gravity: 24.79,
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient",
    perihelion: 740522000,
    aphelion: 816618000,
    eccentricity: 0.0489,
    inclination: 1.3,
    axialTilt: 3.13,
    escape: 59500
  },
  saturn: {
    englishName: "Saturn",
    bodyType: "Planet",
    semimajorAxis: 1433530000,
    meanRadius: 58232,
    mass: { massValue: 5.683, massExponent: 26 },
    density: 0.687,
    sideralOrbit: 10759.22,
    sideralRotation: 10.66,
    moons: new Array(83),
    gravity: 10.44,
    discoveredBy: "Known since antiquity",
    discoveryDate: "Ancient",
    perihelion: 1352550000,
    aphelion: 1514500000,
    eccentricity: 0.0565,
    inclination: 2.49,
    axialTilt: 26.73,
    escape: 35500
  },
  uranus: {
    englishName: "Uranus",
    bodyType: "Planet",
    semimajorAxis: 2872460000,
    meanRadius: 25362,
    mass: { massValue: 8.681, massExponent: 25 },
    density: 1.271,
    sideralOrbit: 30688.5,
    sideralRotation: -17.24,
    moons: new Array(27),
    gravity: 8.69,
    discoveredBy: "William Herschel",
    discoveryDate: "1781",
    perihelion: 2741300000,
    aphelion: 3003620000,
    eccentricity: 0.0457,
    inclination: 0.77,
    axialTilt: 97.77,
    escape: 21300
  },
  neptune: {
    englishName: "Neptune",
    bodyType: "Planet",
    semimajorAxis: 4495060000,
    meanRadius: 24622,
    mass: { massValue: 1.024, massExponent: 26 },
    density: 1.638,
    sideralOrbit: 60182,
    sideralRotation: 16.11,
    moons: new Array(14),
    gravity: 11.15,
    discoveredBy: "Urbain Le Verrier",
    discoveryDate: "1846",
    perihelion: 4444450000,
    aphelion: 4545670000,
    eccentricity: 0.0113,
    inclination: 1.77,
    axialTilt: 28.32,
    escape: 23500
  }
};

function showPlanetDetail(planetId) {
  const d = planetsData[planetId];
  if (!d) return;

  document.getElementById("planet-detail-name").textContent = d.englishName;
  document.getElementById("planet-detail-image").src = `./assets/images/${planetId}.png`;
  document.getElementById("planet-detail-description").textContent = `${d.englishName} is a ${d.bodyType?.toLowerCase()} in our solar system.`;
  document.getElementById("planet-distance").textContent = d.semimajorAxis.toLocaleString() + " km";
  document.getElementById("planet-radius").textContent = d.meanRadius.toLocaleString() + " km";
  document.getElementById("planet-mass").textContent = `${d.mass.massValue} × 10^${d.mass.massExponent} kg`;
  document.getElementById("planet-density").textContent = d.density + " g/cm³";
  document.getElementById("planet-orbital-period").textContent = d.sideralOrbit + " days";
  document.getElementById("planet-rotation").textContent = d.sideralRotation + " hours";
  document.getElementById("planet-moons").textContent = d.moons ? d.moons.length : "0";
  document.getElementById("planet-gravity").textContent = d.gravity + " m/s²";
  document.getElementById("planet-discoverer").textContent = d.discoveredBy;
  document.getElementById("planet-discovery-date").textContent = d.discoveryDate;
  document.getElementById("planet-body-type").textContent = d.bodyType;
  document.getElementById("planet-perihelion").textContent = d.perihelion.toLocaleString() + " km";
  document.getElementById("planet-aphelion").textContent = d.aphelion.toLocaleString() + " km";
  document.getElementById("planet-eccentricity").textContent = d.eccentricity;
  document.getElementById("planet-inclination").textContent = d.inclination + "°";
  document.getElementById("planet-axial-tilt").textContent = d.axialTilt + "°";
  document.getElementById("planet-escape").textContent = d.escape + " m/s";
}

document.querySelectorAll(".planet-card").forEach((card) => {
  card.addEventListener("click", () => {
    const planetId = card.getAttribute("data-planet-id");
    showPlanetDetail(planetId);
  });
});

showPlanetDetail("earth");

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const section = link.getAttribute("data-section");

    document.querySelectorAll(".app-section").forEach((s) => {
      s.style.display = "none";
    });

    document.getElementById(section).style.display = "block";

    document.querySelectorAll(".nav-link").forEach((l) => {
      l.classList.remove("bg-blue-500/10", "text-blue-400");
      l.classList.add("text-slate-300");
    });

    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300");
  });
});

document.querySelectorAll(".app-section").forEach((s, i) => {
  s.style.display = i === 0 ? "block" : "none";
});