{% for icono in iconos %}var {{icono.nombre}} = L.icon({iconUrl: 'static/images/mapas/{{icono.ruta}}', iconSize: [10, 10], iconAnchor: [5, 5], popupAnchor: [0, 0]}); 
{% endfor %}

var grupoVacio = L.layerGroup();

var iconos_elemento = {null: blackCircleIcon };
var grupo_tipoNone = L.layerGroup();
var listado_grupos = [grupo_tipoNone]
{% for tipo in tipos %}iconos_elemento['{{tipo.id}}'] = {{tipo.icono}};
var grupo_tipo{{tipo.id}} = L.layerGroup();
listado_grupos.push(grupo_tipo{{tipo.id}});
{% endfor %}

{% if elementos %}
var {% for elemento in elementos %} e{{elemento.id}} = L.marker([{{elemento.latitud}}, {{elemento.longitud}}],{icon: {% if elemento.tipo %}iconos_elemento['{{elemento.id_tipo}}']{% else %}blackCircleIcon{% endif %}, es_elemento: 1, tiene_incidencias: {{elemento.num_incidencias}} })
.bindPopup(generaPopUpElemento({{elemento.id}}, {{session.permiso}}, '{{elemento.nombre_corto}}', '[{{elemento.latitud}}, {{elemento.longitud}}]'))
.bindTooltip("E{{elemento.id}}<br>{{elemento.nombre_corto}}")
.addTo(grupo_tipo{{elemento.id_tipo}})
.on('popupopen', function() {globo_abierto = {{elemento.id}};actualizarURL()})
.on('popupclose', function() {globo_abierto = 'no';actualizarURL()}) {{ "," if not loop.last }}
{% endfor %}{% endif %}

{% if session.diestro %}
$(".menu_lateral").removeClass("zurdo").addClass("diestro");
$("#todo").removeClass("zurdo").addClass("diestro");
{% endif %}

function onEachFeatureClosure(nombre) {
  return function onEachFeature(feature, layer) {
    popup = "<b>" + nombre + "</b>"
    for (var [key, value] of Object.entries(feature.properties)) {
      popup += "<br>" + key + " - " + value
    }
    layer.bindPopup(popup);
  }
}
{% if geoJSON %}
{% for capa in geoJSON | sort(attribute="nombre") %}
var {{capa.nombre}}g = L.layerGroup();
var {{capa.nombre}}c = {"type": "FeatureCollection","crs": { "type": "name", "properties": { "name": "urn:ogc:def:crs:OGC:1.3:CRS84" } },"features": []}
var {{capa.nombre}}pl = L.geoJSON({{capa.nombre}}c, {
  color: "{{capa.color}}",
  onEachFeature: onEachFeatureClosure('{{capa.nombre}}'),
  pointToLayer: function (feature, latlng) {
      return L.marker(latlng, {icon: {{capa.icono}} })
  }
}).addTo({{capa.nombre}}g);
{% endfor %}
{% endif %}

