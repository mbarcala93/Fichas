var numNuevAcometida = 0
function nuevaAcometida() {
  var html =  '<span id="etiqueta-12_'+ numNuevAcometida +'_orientacion" class="etiqueta etiq{{elemento.id}}">Orientación<br></span>' +
              '<div class="grid_container grbot grid_botonera3">'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;NO&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">NO</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;N&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">N</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;NL&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">NL</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;O&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">O</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="">-</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;L&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">L</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;SO&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">SO</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;S&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">S</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_orientacion" onclick="editaInput(&quot;SL&quot;, &quot;12_'+numNuevAcometida+'_orientacion&quot;, this, &quot;&quot;, 0)">SL</div>'+
              '</div>'+
              '<input id="valor-12_'+ numNuevAcometida +'_orientacion" type="text" class="ficha_ acometida val valor invisible editar " name="acometidanueva|'+ numNuevAcometida +'|orientacion" value="">'+
              '<span id="etiqueta-12_'+ numNuevAcometida +'_altura" class="etiqueta etiq{{elemento.id}}">Profunidad rasante (m)<br></span>' +
              '<div class="grid_container grbot grid_botonera3">'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;1&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">1</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;2&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">2</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;3&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">3</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;4&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">4</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;5&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">5</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;6&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">6</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;7&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">7</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;8&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">8</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;9&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">9</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;.&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">.</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="tecleaInput(&quot;0&quot;, &quot;12_'+numNuevAcometida+'_altura&quot;, this, &quot;&quot;)">0</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_altura" onclick="$(&quot;#valor-12_'+ numNuevAcometida +'_altura&quot;).val($(&quot;#valor-12_'+ numNuevAcometida +'_altura&quot;).val().substring(0, $(&quot;#valor-12_'+ numNuevAcometida +'_altura&quot;).val().length-1));"><span class="material-icons">backspace</span></div>'+
              '</div>'+
              '<input id="valor-12_'+ numNuevAcometida +'_altura" type="text" class="ficha_ acometida val valor editar" name="acometidanueva|'+ numNuevAcometida +'|altura" value=""><br class="val valor">'+
              '<span id="etiqueta-12_'+ numNuevAcometida +'_diametro" class="etiqueta etiq{{elemento.id}}">Diámetro<br></span>' +
              '<div class="grid_container grbot grid_botonera3">'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;40&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">40</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;50&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">50</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;63&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">63</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;65&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">65</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;75&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">75</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;80&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">80</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;90&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">90</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;100&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">100</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;110&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">110</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;125&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">125</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;140&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">140</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;150&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">150</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;160&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">160</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;200&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">200</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;250&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">250</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;300&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">300</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;315&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">315</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;350&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">350</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;400&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">400</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;500&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">500</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;600&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">600</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;630&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">630</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;700&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">700</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;800&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">800</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;900&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">900</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;1000&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">1.000</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_diametro" onclick="editaInput(&quot;1200&quot;, &quot;12_'+numNuevAcometida+'_diametro&quot;, this, &quot;&quot;, 0)">1.200</div>'+
              '</div>'+
              '<input id="valor-12_'+ numNuevAcometida +'_diametro" type="text" class="ficha_ acometida val valor invisible editar" name="acometidanueva|'+ numNuevAcometida +'|diametro" value=""><br class="val valor">'+
              '<span id="etiqueta-12_'+ numNuevAcometida +'_material" class="etiqueta etiq{{elemento.id}}">Material<br></span>' +
              '<div class="grid_container grbot grid_botonera3">'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_material" onclick="editaInput(&quot;H&quot;, &quot;12_'+numNuevAcometida+'_material&quot;, this, &quot;&quot;, 0)">H</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_material" onclick="editaInput(&quot;PVC&quot;, &quot;12_'+numNuevAcometida+'_material&quot;, this, &quot;&quot;, 0)">PVC</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_material" onclick="editaInput(&quot;PEAD&quot;, &quot;12_'+numNuevAcometida+'_material&quot;, this, &quot;&quot;, 0)">PEAD</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_material" onclick="editaInput(&quot;PRFV&quot;, &quot;12_'+numNuevAcometida+'_material&quot;, this, &quot;&quot;, 0)">PRFV</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_material" onclick="editaInput(&quot;FC&quot;, &quot;12_'+numNuevAcometida+'_material&quot;, this, &quot;&quot;, 0)">FC</div>'+
                '<div class="boton panel bot boton-12_'+ numNuevAcometida +'_material" onclick="editaInput(&quot;FD&quot;, &quot;12_'+numNuevAcometida+'_material&quot;, this, &quot;&quot;, 0)">FD</div>'+
              '</div>'+
              '<input id="valor-12_'+ numNuevAcometida +'_material" type="text" class="ficha_ acometida val valor invisible editar" name="acometidanueva|'+ numNuevAcometida +'|material" value=""><br class="val valor">'

  $("#acometidas").append(html);
  expandir_acometidas(1);
  setTimeout(function(){alargaMenu();}, 200);
  numNuevAcometida += 1;
};

function eliminarAcometida(id_acometida, indice) {
  if (confirm("Seguro que desexa eliminar esta acometida? Borraranse as conexións asociadas.")) {
    confirmarEliminarAcometida(id_acometida, indice);
  };
};

function confirmarEliminarAcometida(id_acometida, indice) {
  $.getJSON('/_eliminar_acometida', {
    id_acometida: id_acometida,
    token: token
  }, function(data) {
    if (data.exito == 1) {
      $(".acometida"+indice).css("background-color", "grey" ).hide(600);
      data.conexiones_eliminar.forEach(id_conexion => window["con"+id_conexion].removeFrom(mymap));
    } else {
      alert("Houbo un erro eliminando a acometida. Se o problema persiste contacte co administrador.")
    }
  });
};

var acometida_inicio = "";
var acometida_fin = "";
var pozo_inicio = "";
var pozo_fin = "";

function conectarAcometida(id_acometida, indice, id_pozo) {
  window["leyenda"].remove();
  $("#contenedor_conex").addClass('sombra_resaltado');
  $("#contenedor_conex").css("display", "inline-block");
  setTimeout(function(){
    $("#contenedor_conex").removeClass('sombra_resaltado');
  }, 500);
  if (acometida_inicio) {
    acometida_fin = id_acometida;
    $("#acometida_fin").html("acometida " + indice + " do pozo " + id_pozo);
    pozo_fin = id_pozo;
    window["e"+id_pozo].bindTooltip("fin", {permanent: true}).openTooltip().closePopup();
  } else {
    acometida_inicio = id_acometida;
    $("#acometida_inicio").html("acometida " + indice + " do pozo " + id_pozo);
    window["e"+id_pozo].bindTooltip("inicio", {permanent: true}).openTooltip().closePopup();
    pozo_inicio = id_pozo;
  };
  $(".conecta_.acometida" + indice).css("color", "#00B2E3")
};

function intercambiarIncioFin() {
  var comodin = acometida_inicio;
  acometida_inicio = acometida_fin;
  acometida_fin = comodin;
  comodin = $("#acometida_inicio").html()
  $("#acometida_inicio").html($("#acometida_fin").html());
  $("#acometida_fin").html(comodin);
  window["e"+pozo_inicio].unbindTooltip();
  window["e"+pozo_fin].unbindTooltip();
  window["e"+pozo_inicio].bindTooltip("fin", {permanent: true}).openTooltip().closePopup();
  window["e"+pozo_fin].bindTooltip("inicio", {permanent: true}).openTooltip().closePopup();
  comodin = pozo_fin;
  pozo_fin = pozo_inicio;
  pozo_inicio = comodin;
};

function finalizaCrearConexion() {
  acometida_fin = "";
  acometida_inicio = "";
  window["e"+pozo_inicio].unbindTooltip();
  window["e"+pozo_fin].unbindTooltip();
  $("#acometida_fin, #acometida_inicio").html('');
  $("#contenedor_conex").css("display", "none");
  $(".conecta_").css("color", "inherit");
  window["leyenda"].addTo(mymap);
};

function confirmaCreacionConexion() {
    // $("#botonCrear").hide();
    // $("#botonCancelar").hide();
    $.getJSON('/_crear_conexion', {
      id_acometida_inicio: acometida_inicio,
      id_acometida_fin: acometida_fin,
      token: token
    }, function(data) {
      if (data.exito == 1) {
        window["con" + data.id_conexion] = L.polyline(data.geometria, {color: '#cc4488'})
          .bindPopup("Ø " + data.diametro + "<br><i>" + data.material + "</i><br><span class='clicable' onclick='eliminarConexion("+ data.id_conexion +")'><span class='material-icons'>delete</span> Eliminar</span>")
          .addTo(mymap)

      } else if (data.exito == -1) {
        alert("Erro creando a conexión. Recargue a páxina e inténteo de novo. Se o problema persiste, contacte co administrador.")
      } else if (data.exito == -2) {
        alert("[CSRF] Erro ó creando a conexión. Peche sesión, volva a iniciala e inténteo de novo. Se o problema persiste, contacte co administrador.")
      } else if (data.exito == -3) {
        alert("Non coinciden as características das acometidas. Comprobe que teñen o mesmo material e diámetro. Se o problema persiste, contacte co administrador.")
      }
      finalizaCrearConexion();
      $("#botonCrear").show();
      $("#botonCancelar").show();
    });
  };

function eliminarConexion(id_conexion) {
  if (confirm("Seguro que desexa eliminar esta conexión?")) {
    confirmarEliminarConexion(id_conexion);
  };
};

function confirmarEliminarConexion(id_conexion) {
  $.getJSON('/_eliminar_conexion', {
    id_conexion: id_conexion,
    token: token
  }, function(data) {
    if (data.exito == 1) {
      window['con'+id_conexion].removeFrom(mymap);
    } else {
      alert("Houbo un erro eliminando a conexión. Se o problema persiste contacte co administrador.")
    }
  });
};

function expandir_acometidas(expandir){
  if (expandir) {
    $("#acometidas").show();
    $("#expande_acometidas").hide();
    $("#contrae_acometidas").show();
  }
  else {
    $("#acometidas").hide();
    $("#expande_acometidas").show();
    $("#contrae_acometidas").hide();
  };
  setTimeout(function(){alargaMenu();}, 200);
}
