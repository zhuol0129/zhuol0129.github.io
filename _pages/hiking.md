---
layout: page
title: Hiking
permalink: /beyond/hiking/
description: ""
nav: false
---

<link rel="stylesheet" href="{{ '/assets/maplibre/6.10.0/maplibre-gl.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/beyond-type.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/hiking-map.css' | relative_url }}?v={{ site.time | date: '%s' }}">

<div class="hiking-atlas" data-baseurl="{{ site.baseurl }}">
  <div class="atlas-topline">
    <a class="atlas-back" href="{{ '/beyond/' | relative_url }}">&larr; Beyond</a>
    <span>Parks &amp; forests <span class="atlas-count">15</span></span>
  </div>
  <section class="atlas-frame" aria-label="Places I've visited">
    <div id="hiking-map" class="atlas-map" aria-label="Interactive United States map"></div>
    <div class="atlas-map-heading" aria-hidden="true"><span>MY LITTLE ATLAS</span><strong>United States</strong></div>
    <div class="atlas-controls" aria-label="Map controls" hidden>
      <button type="button" data-map-action="reset" title="Show all places">↺ <span>All places</span></button>
      <button type="button" data-map-action="tilt" aria-pressed="false" title="Tilt the map">Tilt</button>
      <div class="atlas-zoom">
        <button type="button" data-map-action="in" aria-label="Zoom in">+</button>
        <button type="button" data-map-action="out" aria-label="Zoom out">−</button>
      </div>
    </div>
    <p class="atlas-loading" role="status">Opening the map…</p>
    <aside class="atlas-detail" aria-labelledby="place-name" hidden>
      <button type="button" class="atlas-close" aria-label="Close place details">×</button>
      <p class="atlas-kind"></p>
      <h2 id="place-name"></h2>
      <p class="atlas-state"></p>
      <p class="atlas-visit" hidden><span>Visited</span><time></time></p>
      <a class="atlas-photo" hidden><img alt="" loading="lazy"></a>
      <!-- Future content belongs to Zoe: personal photos and travel notes, with no official park links. -->
    </aside>
    <span class="atlas-gesture" aria-hidden="true">Drag to wander · click a pin</span>
  </section>
  <div class="atlas-under-map">
    <p class="atlas-legend"><span data-kind="park">National park</span><span data-kind="forest">National forest</span><span data-kind="historic">Historic park</span><span data-kind="historic-landmark">National historic landmark</span><span data-kind="recreation">National recreation area</span><span data-kind="tribal">Tribal park</span></p>
    <span class="atlas-selection-status" role="status" aria-live="polite"></span>
  </div>
  <nav class="atlas-places" aria-label="Visited places">
    <button type="button" data-place="ACAD" aria-pressed="false" disabled>Acadia</button>
    <button type="button" data-place="ANTE" data-kind="tribal" aria-pressed="false" disabled>Antelope Canyon</button>
    <button type="button" data-place="CAVE" aria-pressed="false" disabled>Carlsbad Caverns</button>
    <button type="button" data-place="CHAU" data-kind="historic-landmark" aria-pressed="false" disabled>Chautauqua Park</button>
    <button type="button" data-place="CUVA" aria-pressed="false" disabled>Cuyahoga Valley</button>
    <button type="button" data-place="DEVA" aria-pressed="false" disabled>Death Valley</button>
    <button type="button" data-place="EVER" aria-pressed="false" disabled>Everglades</button>
    <button type="button" data-place="GOGA" data-kind="recreation" aria-pressed="false" disabled>Golden Gate Bridge</button>
    <button type="button" data-place="GUMO" aria-pressed="false" disabled>Guadalupe Mountains</button>
    <button type="button" data-place="HOBE" data-kind="recreation" aria-pressed="false" disabled>Horseshoe Bend</button>
    <button type="button" data-place="JOTR" aria-pressed="false" disabled>Joshua Tree</button>
    <button type="button" data-place="PISG" data-kind="forest" aria-pressed="false" disabled>Pisgah</button>
    <button type="button" data-place="SAAN" data-kind="historic" aria-pressed="false" disabled>San Antonio Missions</button>
    <button type="button" data-place="WHSA" aria-pressed="false" disabled>White Sands</button>
    <button type="button" data-place="ZION" aria-pressed="false" disabled>Zion</button>
  </nav>
  <p class="atlas-credit">Map: <a href="https://maplibre.org/">MapLibre</a> · <a href="https://www.nps.gov/subjects/gisandmapping/tools-and-data.htm">NPS</a> / <a href="https://data.fs.usda.gov/geodata/edw/datasets.php">USFS</a> boundaries · <a href="https://www.naturalearthdata.com/">Natural Earth</a> / <a href="https://github.com/topojson/us-atlas">US Atlas</a></p>
  <noscript><p>The interactive map needs JavaScript. Visited places are listed above.</p></noscript>
</div>

<script type="module" src="{{ '/assets/js/hiking-map.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
