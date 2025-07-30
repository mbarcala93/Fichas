

var mymap = L.map('mapid',{
  layers: [WMSlayer],
  minZoom: 7,
  zoomControl: false,
  // dragging: false,
  // scrollWheelZoom: false,
  tap: false
}).setView([{{industria.latitud_PV}}, {{industria.longitud_PV}}],17)

var industria = L.marker([{{industria.latitud_PV}}, {{industria.longitud_PV}}],{icon: fucsiaCircleIcon }).addTo(mymap)
