var blackCircleIcon = L.icon({iconUrl: 'static/images/mapas/negro_circulo.png', iconSize: [10, 10], iconAnchor: [5, 5], popupAnchor: [0, 0]}); 

{% for incidencia in incidencias %}

var OpenStreetMap{{incidencia.id}} = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 21,
	nombre: "OpenStreetMap",
	attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
});

var mymap{{incidencia.id}} = L.map('mapid{{incidencia.id}}',{
  layers: [OpenStreetMap{{incidencia.id}}],//[OpenStreetMap{{incidencia.id}}],
  minZoom: 7,
  zoomControl: false,
  // dragging: false,
  // scrollWheelZoom: false,
  tap: false
}).setView([{{incidencia.latitud}}, {{incidencia.longitud}}],17)

var elemento{{incidencia.id}} = L.marker([{{incidencia.latitud}}, {{incidencia.longitud}}],{icon: blackCircleIcon })
  .addTo(mymap{{incidencia.id}});
{% endfor %}
