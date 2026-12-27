mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: listing.geometry.coordinates,
  zoom: 9,
});

const popup = new mapboxgl.Popup({ offset: 25 }).setDOMContent(makePopup());

new mapboxgl.Marker({ color: "black" })
  .setLngLat(listing.geometry.coordinates)
  .setPopup(popup)
  .addTo(map);

function makePopup() {
  const box = document.createElement("div");
  const title = document.createElement("h4");
  const text = document.createElement("p");
  title.textContent = listing.location;
  text.textContent = "Exact Location Provided After Booking";
  box.append(title, text);
  return box;
}