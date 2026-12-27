mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: listing.geometry.coordinates,
  zoom: 9,
});

const marker = new mapboxgl.Marker({ color: "black" })
  .setLngLat(listing.geometry.coordinates)
  .settPopup(new mapboxgl.Popup({offset: 25})
    .setHTML(
      `<h4>${listing.location}</h4><p>Exact Location Provided After Booking</p>`
    ))
  .addTo(map);