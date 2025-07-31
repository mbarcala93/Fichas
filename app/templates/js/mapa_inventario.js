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
}).setView([{{latilong[elemento.id][0]}}, {{latilong[elemento.id][1]}}],15)

var elemento{{elemento.id}} = L.marker([{{latilong[elemento.id][0]}}, {{latilong[elemento.id][1]}}],{icon: fucsiaCircleIcon })
  .addTo(mymap{{elemento.id}})
{%endfor%}  

{% for elemento in elementos %}
var OpenStreetMap{{elemento.id}} = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 21,
	nombre: "OpenStreetMap",
	attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
});

var mymap{{elemento.id}} = L.map('mapid-{{elemento.id}}',{
  layers: [OpenStreetMap{{elemento.id}}],//[OpenStreetMap{{elemento.id}}],
  minZoom: 7,
  zoomControl: false,
  // dragging: false,
  // scrollWheelZoom: false,
  tap: false
}).setView([{{latilong[elemento.id][0]}}, {{latilong[elemento.id][1]}}],15)

var elemento{{elemento.id}} = L.marker([{{latilong[elemento.id][0]}}, {{latilong[elemento.id][1]}}],{icon: fucsiaCircleIcon })
  .addTo(mymap{{elemento.id}})
{% endfor %}






