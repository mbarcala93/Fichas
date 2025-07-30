# -*- coding: utf-8 -*-
from flask import request, session, jsonify
from app import app
from app.auxiliar import get_db, log, logCambios, verificarPermiso, remote_ip
import ast

def nueva_acometida(diccionario_mediciones_acometidas, elemento, cur, id_medicion_acometida, id):
    """Esta función se llama desde app.visor._actualiza_elem
    Se sacó de visor.py para juntar todo lo relativo a acometidas en un archivo aparte.
    Se toma un diccionario de acometidas de la forma nueva: xxx, existente xxx, donde xxx
    son los datos nueva, numero y tipo elemento; se reordena y se ejecuta la actualización
    o inserción en la BD.
    """
    if elemento == "elementos":
        elementos_medicion_acometida = {"orientacion": 1, "altura": 2, "diametro": 3, "material": 4}
    elif elemento == "inspecciones":
        elementos_medicion_acometida = {"valor":1, "etiqueta": 2, "unidades": 3}
    dic_mediciones_acometidas_individuales = {"nueva": {}, "existente": {}}
    for elemento_m_a in diccionario_mediciones_acometidas:
        nueva, numMedicion, tipo_elemento = elemento_m_a.split("|")
        if not dic_mediciones_acometidas_individuales[nueva].get(numMedicion):
            if elemento == "elementos":
                dic_mediciones_acometidas_individuales[nueva][numMedicion] = [id_medicion_acometida, "", "", "", ""]
            if elemento == "inspecciones":
                dic_mediciones_acometidas_individuales[nueva][numMedicion] = [id_medicion_acometida, "", "", ""]
        dic_mediciones_acometidas_individuales[nueva][numMedicion][elementos_medicion_acometida[tipo_elemento]] = diccionario_mediciones_acometidas[elemento_m_a]
    lista_mediciones_acometidas = []
    for medicion_acometida in dic_mediciones_acometidas_individuales['nueva']:
        lista_mediciones_acometidas.append(tuple(dic_mediciones_acometidas_individuales['nueva'][medicion_acometida]))
    if elemento == "inspecciones":
        cur.executemany("INSERT INTO mediciones (id_inspeccion, valor, etiqueta, unidades) VALUES (?, ?, ?, ?)", lista_mediciones_acometidas)
    elif elemento == "elementos":
        cur.executemany("INSERT INTO acometidas (id_elemento, orientacion, altura, diametro, material) VALUES (?, ?, ?, ?, ?)", lista_mediciones_acometidas)
    for medicion_acometida in dic_mediciones_acometidas_individuales['existente']:
        if elemento == "inspecciones":
            cur.execute("SELECT id_inspeccion as id_vinculado FROM mediciones WHERE id = ?", (medicion_acometida,))
            SQL_string = "UPDATE mediciones SET"
        elif elemento == "elementos":
            cur.execute("SELECT id_elemento as id_vinculado FROM acometidas WHERE id = ?", (medicion_acometida,))
            SQL_string = "UPDATE acometidas SET"
        if int(id) != cur.fetchone()['id_vinculado']:
            log(usuario, request.url, 0, elemento)
            return jsonify({"exito":-4})
        lista_valores = []
        for elemento_medicion_acometida in elementos_medicion_acometida:
            if dic_mediciones_acometidas_individuales['existente'][medicion_acometida][elementos_medicion_acometida[elemento_medicion_acometida]]:
                SQL_string += " {} = ?,".format(elemento_medicion_acometida)
                lista_valores.append(dic_mediciones_acometidas_individuales['existente'][medicion_acometida][elementos_medicion_acometida[elemento_medicion_acometida]])
        SQL_string = SQL_string[:-1] + " WHERE id = ?"
        lista_valores.append(medicion_acometida)
        cur.execute(SQL_string, tuple(lista_valores))

@app.route("/_eliminar_acometida")
def _eliminar_acometida():
    if not session.get('logged_in'):
        log(remote_ip(request), request.url, 0)
        return jsonify({"exito":-1})
    usuario = session['username']
    id_acometida = request.args.get("id_acometida")
    TOKEN_form = request.args.get("token")
    if TOKEN_form != session['TOKEN']:
        log(usuario, request.url, 0)
        return jsonify({"exito": -2, "CSRF": 1})

    db = get_db()
    cur = db.cursor()
    cur.execute('SELECT e.id, e.geometria, e.permiso, e.cod_edar, e.tipo_elemento FROM acometidas a LEFT JOIN elementos e ON a.id_elemento = e.id WHERE a.id = ?', (id_acometida,))
    id_elemento, geometria, permiso, cod_edar, tipo_elemento = cur.fetchone()
    if not verificarPermiso(session, cod_edar, permiso):
        log(usuario, request.url, 0)
        return jsonify({"exito":-1})
    # cur.execute("SELECT id FROM conexiones WHERE id_acometida_fin = ? or id_acometida_inicio = ?", (id_acometida, id_acometida))
    # id_conexiones = cur.fetchall()
    # conexiones_eliminar = []
    # for id_conexion in id_conexiones:
    #     conexiones_eliminar.append(id_conexion['id'])
    # cur.execute("DELETE FROM conexiones WHERE id_acometida_fin = ? or id_acometida_inicio = ?", (id_acometida, id_acometida))
    cur.execute('DELETE FROM acometidas WHERE id = ?', (id_acometida,))
    db.commit()
    logCambios(usuario, tipo_elemento, id_acometida, "eliminar", "Acometida", geometria)
    # return jsonify({"exito": 1, "conexiones_eliminar": conexiones_eliminar})
    return jsonify({"exito": 1, "conexiones_eliminar": []})

#################################################
# Código para crear conexiones entre acometidas #
#################################################

# @app.route('/_crear_conexion')
# def _crear_conexion():
#     if not session.get('logged_in'):
#         log(remote_ip(request), request.url, 0)
#         return jsonify({"exito":-1})
#     usuario = session['username']
#     id_acometida_inicio = request.args.get("id_acometida_inicio")
#     id_acometida_fin = request.args.get("id_acometida_fin")
#     TOKEN_form = request.args.get("token")
#     if TOKEN_form != session['TOKEN']:
#         log(usuario, request.url, 0)
#         return jsonify({"exito": -2, "CSRF": 1})

#     db = get_db()
#     cur = db.cursor()
#     dic_acometidas = {"id_acometida_inicio": [id_acometida_inicio, "cod_edar", "geometria", "material", "diametro"], "id_acometida_fin": [id_acometida_fin, "cod_edar", "geometria", "material", "diametro"]}
#     for id_acometida in dic_acometidas:
#         cur.execute('SELECT a.material, a.diametro, e.id, e.geometria, e.permiso, e.cod_edar, e.tipo_elemento FROM acometidas a LEFT JOIN elementos e ON a.id_elemento = e.id WHERE a.id = ?', (dic_acometidas[id_acometida][0],))
#         material, diametro, id_elemento, geometria, permiso, cod_edar, tipo_elemento = cur.fetchone()
#         if not verificarPermiso(session, cod_edar, permiso):
#             log(usuario, request.url, 0)
#             return jsonify({"exito":-1})
#         dic_acometidas[id_acometida][1] = cod_edar
#         dic_acometidas[id_acometida][2] = geometria
#         dic_acometidas[id_acometida][3] = material
#         dic_acometidas[id_acometida][4] = diametro
#     if dic_acometidas["id_acometida_inicio"][1] != dic_acometidas["id_acometida_fin"][1] or dic_acometidas["id_acometida_inicio"][3] != dic_acometidas["id_acometida_fin"][3] or dic_acometidas["id_acometida_inicio"][4] != dic_acometidas["id_acometida_fin"][4]:
#         log(usuario, request.url, 0)
#         return jsonify({"exito":-3})
#     cur.execute('INSERT INTO conexiones (id_acometida_inicio, id_acometida_fin) VALUES (?, ?)', (id_acometida_inicio, id_acometida_fin))
#     db.commit()
#     ultimo_id = cur.lastrowid
#     geometria_ambas = [ast.literal_eval(dic_acometidas["id_acometida_inicio"][2]), ast.literal_eval(dic_acometidas["id_acometida_fin"][2])]
#     logCambios(usuario, "Conexion", ultimo_id, "creado", "", str(geometria_ambas))
#     return jsonify({"exito": 1, "id_conexion":ultimo_id, "geometria": geometria_ambas, "material": material, "diametro": diametro})

# def obtener_conexiones(cod_edar):
#     "Devuelve una lista de diccionarios de conexiones para ser representados en /visor-cod_edar"
#     if not session.get('logged_in'):
#         log(remote_ip(request), request.url, 0)
#         return jsonify({"exito":-1})
#     db = get_db()
#     cur = db.cursor()
#     cur.execute("SELECT c.id, ai.material, ai.diametro, ei.geometria as geometria_inicio, ef.geometria  as geometria_fin FROM conexiones c " +
#                 "INNER JOIN acometidas ai ON c.id_acometida_inicio = ai.id " +
#                 "INNER JOIN acometidas af ON c.id_acometida_fin = af.id " +
#                 "INNER JOIN elementos ei ON ei.id = ai.id_elemento "  +
#                 "INNER JOIN elementos ef ON ef.id = af.id_elemento " +
#                 "WHERE ei.cod_edar = ?", (cod_edar,))
#     conexiones = cur.fetchall()
#     return conexiones

# @app.route('/_eliminar_conexion')
# def _eliminar_conexion():
#     if not session.get('logged_in'):
#         log(remote_ip(request), request.url, 0)
#         return jsonify({"exito":-1})
#     usuario = session['username']
#     id_conexion = request.args.get("id_conexion")
#     TOKEN_form = request.args.get("token")
#     if TOKEN_form != session['TOKEN']:
#         log(usuario, request.url, 0)
#         return jsonify({"exito": -2, "CSRF": 1})
#     db = get_db()
#     cur = db.cursor()
#     cur.execute("SELECT e.cod_edar, e.permiso, e.tipo_elemento, e.geometria FROM conexiones c INNER JOIN acometidas a ON c.id_acometida_inicio = a.id OR c.id_acometida_fin = a.id INNER JOIN elementos e ON e.id = a.id_elemento WHERE c.id = ?", (id_conexion,))
#     cod_edar, permiso, tipo_elemento, geometria = cur.fetchone()
#     if not verificarPermiso(session, cod_edar, permiso):
#         log(usuario, request.url, 0)
#         return jsonify({"exito": -1})
#     cur.execute("DELETE FROM conexiones WHERE id = ?", (id_conexion,))
#     db.commit()
#     logCambios(usuario, tipo_elemento, id_conexion, "eliminar", "Conexión", geometria)
#     return jsonify({"exito": 1})
