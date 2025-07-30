{% for icono in iconos %}var {{icono.nombre}} = L.icon({iconUrl: 'static/images/mapas/{{icono.ruta}}', iconSize: [10, 10], iconAnchor: [5, 5], popupAnchor: [0, 0]});
{% endfor %}


{% for elemento in elementos %}
var OpenStreetMap{{elemento.id}} = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 21,
	nombre: "OpenStreetMap",
	attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
});

var mymap{{elemento.id}} = L.map('mapid{{elemento.id}}',{
  layers: [OpenStreetMap{{elemento.id}}],//[OpenStreetMap{{elemento.id}}],
  minZoom: 7,
  zoomControl: false,
  // dragging: false,
  // scrollWheelZoom: false,
  tap: false
}).setView([{{elemento.latitud}}, {{elemento.longitud}}],17)

var elemento{{elemento.id}} = L.marker([{{elemento.latitud}}, {{elemento.longitud}}],{icon: fucsiaCircleIcon })
  .addTo(mymap{{elemento.id}})
{% endfor %}
