function numeroConPuntos(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

function sustituyeNumero(esto) {
  var val = parseInt($(esto).text());
  val = numeroConPuntos(val);
  $(esto).text(val);
};

$(document).ready(function() {
  $( ".numero" ).each(sustituyeNumero(this));

  alargaMenu();
  if (!mq.matches) {
    $("#nome_paxina").html($("#nome_paxina").attr("alt"))
    $("#nome_sesion").html($("#nome_sesion").attr("alt"))
    $("#texto_manual").html($("#texto_manual").attr("alt"))
    var a = $("#nome_paxina").width();
    var c = $("#logoutUsuario").width();
    var w = $(window).width();
    if (w < a + c && w >= a ) {
      $("#logoutUsuario").removeClass('derecha').css('text-align', 'right').css('marginRight', '10px')
    }
  }
  setTimeout(function(){alargaMenu();}, 600);
});

const mq = window.matchMedia( "(min-width: 968px)" );

$(window).resize(function() {
  alargaMenu();
});

var bloquea_menu = 0;

function abreMenu() {
  bloquea_menu = 1;
  $(".menu_lateral").addClass("width", 300);
  $("#boton_cerrar").css("display", "inline-block");
  $("#boton_abrir").css("display", "none");
};

function cierraMenu() {
  bloquea_menu = 0;
  $(".menu_lateral").removeClass("width", 300);
  $("#boton_abrir").css("display", "inline-block");
  $("#boton_cerrar").css("display", "none");
};

function alargaMenu() {
  var largo_todo = parseInt($("#todo").css("height").split("px")[0]) + 25
  var largo_ventana = window.innerHeight - 60
  if (largo_todo > largo_ventana) {
    var largo = (largo_todo+15)+"px"
  } else {var largo = (largo_ventana)+"px";}
  $("aside.menu_lateral").css("height",largo)
};

function modoEdicion(id) {
  $(".editar").toggle();
  $("#boton_upload").hide();
  $(".editar" + id).toggle();
  setTimeout(function(){alargaMenu();}, 300);
};

function mensaxeErroAJAX(data) {
  if (typeof data.responseJSON != "undefined") {var error = data.responseJSON.error;} else {var error = "Erro no servidor. "};
  alert(error + " Se o problema persiste contacte co administrador.");
};

function fechaBonita(fecha) {
  var fecha_str = String(fecha)
  var fecha_bonita = fecha_str.substr(6,2) + "/" + fecha_str.substr(4,2) + "/" + fecha_str.substr(0,4)
  return fecha_bonita
}

function sustituyePuntoDecimal(esto) {
  var valor = $(esto).val();
  var valor_corregido = valor.replace(",", ".");
  valor_corregido = valor_corregido.replace("..", ".");
  valor_corregido = valor_corregido.replace(/[a-zA-Z ]/g, "");
  $(esto).val(valor_corregido);
}

function letraDNI(input_DNI) {
  var letras = ["T", "R", "W", "A", "G", "M", "Y", "F", "P", "D", "X", "B", "N", "J", "Z", "S", "Q", "V", "H", "L", "C", "K", "E"]
  var resto = input_DNI%23;
  var letra = letras[resto];
  if (letra == undefined) {letra = "-comprobe números-"}
  return letra
};

function compruebaDNI(esto, id) {
  var input_DNI = $(esto).val();
  if (input_DNI.length == 8) {
    $(esto).val(input_DNI + letraDNI(input_DNI))
    if (letraDNI(input_DNI).length > 9) {
      $("#DNI_correcto"+id).addClass("invisible");
      $("#DNI_incorrecto"+id).removeClass("invisible");
    } else {
      $("#DNI_incorrecto"+id).addClass("invisible");
      $("#DNI_correcto"+id).removeClass("invisible");
    }
  } else if (input_DNI.length == 9) {
    var numeros_DNI = input_DNI.substr(0, 8);
    var letra_DNI = input_DNI.substr(8, 1);
    if  (letra_DNI != letraDNI(numeros_DNI)) {
      $("#DNI_correcto"+id).addClass("invisible");
      $("#DNI_incorrecto"+id).removeClass("invisible");
    } else {
      $("#DNI_incorrecto"+id).addClass("invisible");
      $("#DNI_correcto"+id).removeClass("invisible");
    }
  } else if (input_DNI.length < 8) {
    $(".checkeo_DNI"+id).addClass("invisible");
  } else if (input_DNI.length > 9) {
    $("#DNI_correcto"+id).addClass("invisible");
    $("#DNI_incorrecto"+id).removeClass("invisible");
  }

}
