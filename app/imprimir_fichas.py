"# -*- coding: utf-8 -*-

from app import app
from flask import request,jsonify, render_template
from urllib.parse import unquote_plus
from app.auxiliar import get_db, logeado, verifica_permiso, Configuracion, lista_id, sqliteRow2list_dict

@app.route('/fichas_inventario')
@app.route('/fichas_inventario-t<tipo>')
@app.route('/fichas_inventario-e<id_elemento>')
@logeado
@verifica_permiso('concello', 0)
def fichas_inventario(usuario, tipo=None, id_elemento=None):
    db = get_db()
    cur = db.cursor()
    if tipo:
        filtro_SQL = " WHERE e.id_tipo = ? "
        tupla_SQL = (tipo,)
    elif id_elemento:
        filtro_SQL = " WHERE e.id = ? "
        tupla_SQL = (id_elemento,)
    else:
        filtro_SQL = ""
        tupla_SQL = ()

    cur.execute('SELECT e.*, t.etiqueta as tipo, st.etiqueta as subtipo, f.ruta as ruta_foto ' +
                'FROM elementos e ' +
                'LEFT JOIN tipos t ON e.id_tipo = t.id ' +
                'LEFT JOIN subtipos st ON e.id_subtipo = st.id ' +
                'INNER JOIN iconos i ON t.id_icono = i.id ' +
                'LEFT JOIN fotos f ON e.id_foto_principal = f.id ' +
                '{}'.format(filtro_SQL), tupla_SQL)
    elementos = cur.fetchall()
    cur.execute('SELECT * FROM iconos')
    iconos = cur.fetchall()

    lista_elementos = lista_id(elementos)

    cur.execute('SELECT i.*, fp.ruta as foto_principal, fs.ruta as foto_secundaria ' +
                'FROM inspecciones i ' +
                'LEFT JOIN fotos fp ON fp.id = i.id_foto_principal ' +
                'LEFT JOIN fotos fs ON fs.id = i.id_foto_secundaria ' +
                'WHERE id_elemento in ({})'.format(lista_elementos))
    inspecciones = cur.fetchall()
    cur.execute('SELECT m.* ' +
                'FROM mediciones m ' +
                'WHERE m.id_elemento in ({})'.format(lista_elementos))
    mediciones = cur.fetchall()

    resultados = {
                   "url": request.path,
                   "pagina": "ajustes",
                   "app": Configuracion.titulo,
                   "titulo": "Ficha imprimir"
                 }
    return render_template("html/imprimir/ficha_elemento.html",
                            resultados=resultados,
                            elementos=elementos,
                            iconos=iconos,
                            inspecciones=inspecciones,
                            mediciones=mediciones)

@app.route('/fichas_actuaciones')
@app.route('/fichas_actuacion-<id_actuacion>')
@logeado
@verifica_permiso('concello', 0)
def fichas_actuaciones(usuario, id_actuacion=None):
    db = get_db()
    cur = db.cursor()
    if id_actuacion:
        filtro_SQL = " WHERE id = ? "
        tupla_SQL = (id_actuacion,)
    else:
        filtro_SQL = ""
        tupla_SQL = ()

    cur.execute("SELECT * FROM actuaciones a {}".format(filtro_SQL), tupla_SQL )
    actuaciones = cur.fetchall()
    lista_actuaciones = lista_id(actuaciones)
    cur.execute("SELECT * FROM unidades_act ua " +
                "INNER JOIN unidades_BP ubp ON ubp.id = ua.id_unidad_BP " +
                "WHERE ua.id_actuacion in ({})".format(lista_actuaciones) +
                "ORDER BY ubp.codigo ")
    unidades = cur.fetchall()
    lista_unidades_actuacion = lista_id(unidades)
    
    cur.execute('SELECT e.*, mua.*, "pte" as id_incidencia FROM elementos e ' +
                "INNER JOIN mediciones_unidades_act mua ON mua.es_unidad||mua.id_medicion = 1||e.id " +
                # "LEFT JOIN incidencias i ON i.id_elemento = e.id " + 
                "WHERE mua.id_unidad_act in ({})".format(lista_unidades_actuacion))
    elementos = cur.fetchall()
    
    cur.execute("SELECT m.*, mua.id_unidad_act, 'pte' as id_incidencia FROM mediciones m " +
                "INNER JOIN mediciones_unidades_act mua ON mua.es_unidad||mua.id_medicion = 0||m.id " +
                # 'INNER JOIN unidades_act ua ON ua.id = mua.id_unidad_act ' +
                # "INNER JOIN incidencias i ON i.id_actuacion = ua.id_actuacion " + 
                "WHERE mua.id_unidad_act in ({}) ".format(lista_unidades_actuacion) #+
                # "AND i.id_elemento = m.id_elemento"
                )
    mediciones = cur.fetchall()
    
    cur.execute("SELECT i.*, e.latitud, e.longitud " +
                "FROM incidencias i " +
                "INNER JOIN elementos e ON e.id = i.id_elemento " +
                "WHERE i.id_actuacion in ({})".format(lista_actuaciones))
    incidencias = cur.fetchall()
    resultados = {
                "url": request.path,
                "pagina": "actuaciones",
                "app": Configuracion.titulo,
                "titulo": "Ficha imprimir"
                }
    return render_template("html/imprimir/ficha_actuacion.html",
                            resultados=resultados,
                            actuaciones=actuaciones,
                            unidades=unidades,
                            mediciones=mediciones,
                            elementos=elementos,
                            incidencias=incidencias)

@app.route('/fichas_incidencias')
@app.route('/fichas_incidencias-<id_inicio>-<id_fin>')
@app.route('/ficha_incidencia-<id_incidencia>')
@logeado
@verifica_permiso('concello', 0)
def fichas_incidencias(usuario, id_incidencia=None, id_inicio=None, id_fin=None):
    db = get_db()
    cur = db.cursor()
    if id_inicio:
        filtro_SQL = " WHERE i.id >= ? AND i.id <= ? "
        tupla_SQL = (id_inicio, id_fin)
    elif id_incidencia:
        filtro_SQL = " WHERE i.id = ? "
        tupla_SQL = (id_incidencia, )
    else:
        filtro_SQL = ""
        tupla_SQL = ()

    cur.execute("SELECT i.*, e.latitud, e.longitud, a.descripcion as act_descripcion FROM incidencias i " + 
                "INNER JOIN actuaciones a ON i.id_actuacion = a.id " +
                "INNER JOIN elementos e ON e.id = i.id_elemento {}".format(filtro_SQL), tupla_SQL )
    incidencias = cur.fetchall()

    resultados = {
                "url": request.path,
                "pagina": "incidencias",
                "app": Configuracion.titulo,
                "titulo": "Imprimir incidencias"
                }
    return render_template("html/imprimir/ficha_incidencias.html",
                            resultados=resultados,
                            incidencias=incidencias)