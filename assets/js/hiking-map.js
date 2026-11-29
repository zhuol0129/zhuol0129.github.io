const atlas = document.querySelector(".hiking-atlas");

if (atlas) {
  const container = atlas.querySelector(".atlas-map");
  const loading = atlas.querySelector(".atlas-loading");
  const controls = atlas.querySelector(".atlas-controls");
  const detail = atlas.querySelector(".atlas-detail");
  const status = atlas.querySelector(".atlas-selection-status");
  const links = [...atlas.querySelectorAll("[data-place]")];
  const tiltButton = atlas.querySelector('[data-map-action="tilt"]');
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = () => container.clientWidth < 761;
  const duration = () => (reducedMotion.matches ? 0 : 850);
  const asset = (name) => {
    const url = new URL(`../data/hiking/${name}`, import.meta.url);
    url.search = new URL(import.meta.url).search;
    return url.href;
  };
  const overview = [
    [-125, 24],
    [-66, 49.5],
  ];
  let map;
  let ready = false;
  let selected = null;
  let lastTrigger = null;
  let tilted = false;
  const markers = [];

  async function start() {
    const [maplibre, response] = await Promise.all([import("../maplibre/6.10.0/maplibre-gl.mjs"), fetch(asset("places.json"))]);
    if (!response.ok) throw new Error("The place list could not be loaded.");
    const places = await response.json();
    const byId = new Map(places.map((place) => [place.id, place]));
    atlas.querySelector(".atlas-count").textContent = places.length;
    maplibre.setWorkerUrl(new URL("../maplibre/6.10.0/maplibre-gl-worker.mjs", import.meta.url).href);

    const active = ["boolean", ["feature-state", "selected"], false];
    const color = ["case", active, "#d17b52", ["get", "color"]];
    map = new maplibre.Map({
      container,
      attributionControl: false,
      center: [-96, 38],
      zoom: 3,
      minZoom: 1.5,
      maxZoom: 11,
      maxPitch: 55,
      renderWorldCopies: false,
      cooperativeGestures: true,
      style: {
        version: 8,
        sources: {
          land: { type: "geojson", data: asset("land.geojson") },
          states: { type: "geojson", data: asset("us-states.geojson") },
          lakes: { type: "geojson", data: asset("lakes.geojson") },
          places: { type: "geojson", data: asset("places.geojson"), promoteId: "id" },
        },
        layers: [
          { id: "water", type: "background", paint: { "background-color": "#dce8e4" } },
          { id: "land", type: "fill", source: "land", paint: { "fill-color": "#eaece0" } },
          { id: "states", type: "fill", source: "states", paint: { "fill-color": "#f6f4e9" } },
          { id: "state-edges", type: "line", source: "states", paint: { "line-color": "#b4bfae", "line-width": 0.65 } },
          { id: "lakes", type: "fill", source: "lakes", paint: { "fill-color": "#dce8e4" } },
          { id: "park-fill", type: "fill", source: "places", paint: { "fill-color": color, "fill-opacity": 0.65 } },
          { id: "park-edge", type: "line", source: "places", paint: { "line-color": color, "line-width": ["case", active, 2.5, 1.2] } },
          {
            id: "park-rise",
            type: "fill-extrusion",
            source: "places",
            paint: { "fill-extrusion-color": color, "fill-extrusion-height": 0, "fill-extrusion-opacity": 0.8 },
          },
        ],
      },
    });

    await new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error("The map took too long to load.")), 20000);
      map.once("load", () => {
        clearTimeout(timeout);
        resolve();
      });
      map.once("error", (event) => {
        clearTimeout(timeout);
        reject(event.error);
      });
    });

    ready = true;
    links.forEach((button) => {
      button.disabled = false;
    });
    loading.hidden = true;
    controls.hidden = false;

    function clearSelection(returnFocus = false) {
      if (selected) map.setFeatureState({ source: "places", id: selected }, { selected: false });
      selected = null;
      detail.hidden = true;
      status.textContent = "";
      links.forEach((link) => link.setAttribute("aria-pressed", "false"));
      markers.forEach(({ button }) => button.setAttribute("aria-pressed", "false"));
      if (returnFocus && lastTrigger) lastTrigger.focus({ preventScroll: true });
    }

    function fitOverview(animate = true) {
      map.fitBounds(overview, {
        padding: { top: 100, bottom: 45, left: mobile() ? 22 : 55, right: mobile() ? 22 : 55 },
        pitch: 0,
        bearing: 0,
        duration: animate ? duration() : 0,
      });
    }

    function selectPlace(place, trigger) {
      clearSelection();
      selected = place.id;
      lastTrigger = trigger;
      map.setFeatureState({ source: "places", id: place.id }, { selected: true });
      atlas.querySelector("#place-name").textContent = place.name;
      atlas.querySelector(".atlas-kind").textContent = place.kind;
      atlas.querySelector(".atlas-state").textContent = place.state;
      const visit = atlas.querySelector(".atlas-visit");
      const time = visit.querySelector("time");
      visit.hidden = !place.visited;
      time.textContent = place.visited ? place.visited.replaceAll("-", ".") : "";
      if (/^\d{4}-\d{2}(?:-\d{2})?$/.test(place.visited || "")) {
        time.setAttribute("datetime", place.visited);
      } else {
        time.removeAttribute("datetime");
      }
      const photo = atlas.querySelector(".atlas-photo");
      const image = photo.querySelector("img");
      photo.hidden = !place.photo;
      if (place.photo) {
        const url = new URL(`${atlas.dataset.baseurl || ""}/${place.photo.replace(/^\//, "")}`, location.origin);
        photo.href = url.href;
        photo.target = "_blank";
        photo.rel = "noopener";
        image.src = url.href;
        image.alt = place.photoAlt || place.name;
      } else {
        image.removeAttribute("src");
        photo.removeAttribute("href");
      }
      detail.hidden = false;
      status.textContent = `${place.name} · ${place.kind}`;
      links.find((link) => link.dataset.place === place.id)?.setAttribute("aria-pressed", "true");
      markers.forEach(({ button, place: item }) => button.setAttribute("aria-pressed", String(item.id === place.id)));
      const bounds = place.bounds.map((point, index) => point.map((coordinate) => coordinate + (index ? 0.12 : -0.12)));
      map.fitBounds(bounds, {
        padding: mobile() ? { top: 105, bottom: detail.offsetHeight + 40, left: 40, right: 40 } : { top: 100, bottom: 65, left: 325, right: 100 },
        maxZoom: 7.2,
        pitch: tilted ? 45 : 0,
        duration: duration(),
      });
    }

    const symbols = {
      park: '<path d="m2 13 5-9 4 6 2-3 4 6H2Z"/><path d="m5.3 7 1.7 2 1.7-2"/>',
      forest: '<path d="m9 2-4 5h2l-4 5h5v4h2v-4h5l-4-5h2L9 2Z"/>',
      historic: '<path d="M3 16V7l6-4 6 4v9M1 16h16M6 16v-6h6v6M7 6h4"/>',
    };
    const colors = { park: "#267064", forest: "#827047", historic: "#b96145", recreation: "#4c7890", tribal: "#7b6b91" };
    for (const place of places) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "atlas-pin";
      button.dataset.kind = place.category;
      button.style.setProperty("--pin-color", colors[place.category]);
      button.setAttribute("aria-label", `${place.name} ${place.kind}`);
      button.setAttribute("aria-pressed", "false");
      // These are fixed UI symbols, not place data or supplied HTML.
      button.innerHTML = `<svg class="atlas-pin-stem" aria-hidden="true"><line x1="16" y1="16"/><circle r="3"/></svg><span class="atlas-pin-face"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true">${symbols[place.category] || symbols.park}</svg></span><span class="atlas-pin-label"></span>`;
      button.querySelector(".atlas-pin-label").textContent = place.name;
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        selectPlace(place, button);
      });
      const marker = new maplibre.Marker({ element: button, anchor: "center", subpixelPositioning: true }).setLngLat(place.center).addTo(map);
      markers.push({ marker, button, place });
    }

    // Separate nearby Southwest pins at overview scale. Stems end at the true coordinates.
    function spreadPins() {
      const spread = Math.max(0, Math.min(1, (6 - map.getZoom()) / 2));
      const offsets = { CAVE: [26, 0], GUMO: [-8, 26], WHSA: [-12, -22], ANTE: [24, -42], HOBE: [-17, mobile() ? 46 : 14], ZION: [-12, -25] };
      markers.forEach(({ marker, button, place }) => {
        const offset = (offsets[place.id] || [0, -7]).map((value) => value * spread);
        marker.setOffset(offset);
        const end = [16 - offset[0], 16 - offset[1]];
        const line = button.querySelector("line");
        line.setAttribute("x2", end[0]);
        line.setAttribute("y2", end[1]);
        const point = button.querySelector("circle");
        point.setAttribute("cx", end[0]);
        point.setAttribute("cy", end[1]);
      });
    }
    map.on("zoom", spreadPins);

    // Sparse state labels provide orientation without a runtime font or tile service.
    const labels = [
      ["CA", -120, 37],
      ["NV", -116.8, 39.5],
      ["UT", -111.5, 39.5],
      ["AZ", -111.7, 34.3],
      ["NM", -106, 34.7],
      ["TX", -99.7, 31.1],
      ["CO", -105.5, 39],
      ["MT", -110.5, 47],
      ["WA", -120.7, 47.5],
      ["OR", -120.5, 44],
      ["ID", -114.5, 44.2],
      ["WY", -107.5, 43],
      ["ND", -100.5, 47.4],
      ["SD", -100.2, 44.5],
      ["NE", -99.8, 41.5],
      ["KS", -98.3, 38.6],
      ["OK", -97.5, 35.5],
      ["MN", -94.5, 46],
      ["IA", -93.5, 42],
      ["MO", -92.5, 38.4],
      ["AR", -92.5, 34.6],
      ["LA", -92, 31],
      ["WI", -89.7, 44.5],
      ["IL", -89.2, 40],
      ["MI", -85.5, 44],
      ["IN", -86.2, 40],
      ["OH", -82.8, 40],
      ["TN", -86, 35.8],
      ["MS", -89.7, 32.5],
      ["AL", -86.9, 32.4],
      ["GA", -83.5, 32.6],
      ["FL", -82, 28],
      ["NC", -79.5, 35.5],
      ["VA", -79.2, 37.6],
      ["PA", -77.9, 40.9],
      ["NY", -75.6, 43],
      ["ME", -69, 45.7],
    ];
    for (const [name, lng, lat] of labels) {
      const label = document.createElement("span");
      label.className = "atlas-state-label";
      label.textContent = name;
      label.setAttribute("aria-hidden", "true");
      new maplibre.Marker({ element: label, anchor: "center" }).setLngLat([lng, lat]).addTo(map);
    }

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (!ready) return;
        event.preventDefault();
        selectPlace(byId.get(link.dataset.place), link);
        if (mobile()) {
          atlas.querySelector(".atlas-frame").scrollIntoView({ behavior: reducedMotion.matches ? "instant" : "smooth", block: "center" });
        }
      });
    });
    map.on("click", "park-fill", (event) => {
      const place = byId.get(event.features[0]?.properties.id);
      if (place)
        selectPlace(
          place,
          links.find((link) => link.dataset.place === place.id)
        );
    });
    map.on("mouseenter", "park-fill", () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", "park-fill", () => {
      map.getCanvas().style.cursor = "";
    });
    atlas.querySelector(".atlas-close").addEventListener("click", () => clearSelection(true));
    atlas.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && selected) {
        event.preventDefault();
        clearSelection(true);
      }
    });
    controls.addEventListener("click", (event) => {
      const action = event.target.closest("button")?.dataset.mapAction;
      if (action === "reset") {
        clearSelection();
        tilted = false;
        tiltButton.setAttribute("aria-pressed", "false");
        map.setPaintProperty("park-rise", "fill-extrusion-height", 0);
        fitOverview();
      } else if (action === "tilt") {
        tilted = !tilted;
        tiltButton.setAttribute("aria-pressed", String(tilted));
        map.setPaintProperty("park-rise", "fill-extrusion-height", tilted ? ["case", active, 9000, 5000] : 0);
        map.easeTo({ pitch: tilted ? 45 : 0, bearing: tilted ? -12 : 0, duration: duration() });
      } else if (action === "in" || action === "out") {
        map.easeTo({ zoom: map.getZoom() + (action === "in" ? 1 : -1), duration: duration() / 2 });
      }
    });
    map.on("resize", () => {
      if (!selected) fitOverview(false);
    });
    fitOverview(false);
    spreadPins();
  }

  start().catch((error) => {
    ready = false;
    controls.hidden = true;
    loading.hidden = false;
    loading.textContent = "The map is unavailable. Visited places are listed below.";
    console.warn("Hiking map:", error);
    if (map) map.remove();
  });
}
