/* Insertar un Documento */
db.usuarios.insertOne({nombre:"Lucas", apellido:"Olivera", email:"lucas.olivera@gmail.com"})

/* Insertar varios Documentos */
db.usuarios.insertMany([
    {nombre:"Federico", apellido:"Bustos", email:"federico.bustos@gmail.com"},
    {nombre:"Maria", apellido:"Damiani", email:"maria.damiani@gmail.com"}
])

/* Listar todos los Documentos */
db.usuarios.find()

/* Listar un Documento en particular */
db.usuarios.find({email:"federico.bustos@gmail.com"})

/* Desafio: Crear Estudiantes
Una vez que corrobores que mongo está instalado en computador, a partir del cliente CLI, crear una base de datos de nombre “estudiantes”
Agregar 5 estudiantes diferentes con los campos “nombre”, “apellido”, “curso”, “correo”. Puedes utilizar db.collection.insertMany()
Una vez agregados, listar a los estudiantes de dicha colección y corroborar su persistencia. */

db.createCollection("estudiantes")
db.estudiantes.insertMany([
    {nombre:"Lucas", apellido:"Olivera", curso:"Backend I", correo:"lucas.olivera@gmail.com"},
    {nombre:"Federico", apellido:"Bustos", curso:"Backend II", correo:"federico.bustos@gmail.com"},
    {nombre:"Maria", apellido:"Damiani", curso:"Backend II", correo:"maria.damiani@gmail.com"},
    {nombre:"Julian", apellido:"Muriel", curso:"Backend I", correo:"julian.muriel@gmail.com"},
    {nombre:"Santiago", apellido:"Perez", curso:"Backend III", correo:"santi.perez@gmail.com"}
])
db.estudiantes.find()


/* Desafio: Crear Mascotas
Se creará una base de datos llamada “baseCRUD”.
Se agregará una colección llamada “mascotas”
Se agregarán 3 mascotas con las propiedades: nombre, especie, edad
Se buscarán mascotas por su especie
Contar el número de mascotas totales agregadas. */

db.createCollection("mascotas")
db.mascotas.insertMany([
    {nombre:"Amy", especie:"gato", edad:12},
    {nombre:"Benita", especie:"gato", edad:11},
    {nombre:"Mora", especie:"perro", edad:10}
])
db.mascotas.find({especie:"gato"})
db.mascotas.countDocuments()


/* Desafio: Estudiantes
Sobre una base de datos llamada “colegio”, crear una colección “estudiantes” donde se agregarán documentos con los siguientes datos:
nombre
apellido
curso
edad
correo
sexo 
Crear 5 estudiantes (Insert Many) con los campos mencionados arriba. Además, crear un estudiante sólo con nombre, apellido y curso. ¿Es posible?
Realizar una búsqueda para obtener a todos los estudiantes.
Realizar una búsqueda para obtener a todos los estudiantes de sexo H (hombre)
Realizar un conteo para obtener el número de documentos totales.
Realizar un conteo para obtener el número de documentos totales que cumplan con el criterio: “Es mujer” */

db.estudiantes.insertMany([
    {nombre:"Lucas", apellido:"Olivera", curso:"Backend I", edad:25, correo:"lucas.olivera@gmail.com", sexo:"M"},
    {nombre:"Federico", apellido:"Bustos", curso:"Backend II", edad:23, correo:"federico.bustos@gmail.com", sexo:"M"},
    {nombre:"Maria", apellido:"Damiani", curso:"Backend II", edad:25, correo:"maria.damiani@gmail.com", sexo:"F"},
    {nombre:"Julian", apellido:"Muriel", curso:"Backend I", edad:24, correo:"julian.muriel@gmail.com", sexo:"M"},
    {nombre:"Santiago", apellido:"Perez", curso:"Backend III", edad:26, correo:"santi.perez@gmail.com", sexo:"M"}
])
db.estudiantes.insertOne({nombre:"Lautaro", apellido:"Aguilar", curso:"Backend III"})
db.estudiantes.find() /* en SQL sería SELECT * FROM estudiantes */
db.estudiante.find({sexo:"M"}) /* en SQL SELECT * FROM estudiantes WHERE sexo == "M" */
db.estudiantes.countDocuments()
db.estudiantes.find({sexo:"F"}).count()

/* asado en nuestra base de datos “colegio”
Se agregarán 5 estudiantes más, con diferentes campos y con la misma estructura. además, crear 1 alumno sólo con nombre.
Realizar una búsqueda aplicando ordenamientos, proyecciones, saltos y límites.
Se analizarán los resultados de las proyecciones, saltos, ordenamientos y límites. ¿Cómo se comportan los documentos que tienen campos incompletos? */

db.estudiantes.insertMany([
    {nombre:"Cristian", apellido:"Lucena", curso:"Backend I", edad:25, correo:"cris.lucena@gmail.com", sexo:"M"},
    {nombre:"Facundo", apellido:"Riccio", curso:"Backend II", edad:23, correo:"facu.riccio@gmail.com", sexo:"M"},
    {nombre:"Jonathan", apellido:"Aguirre", curso:"Backend II", edad:25, correo:"j.aguirre@gmail.com", sexo:"F"},
    {nombre:"Jerlib"}
])

db.estudiantes.find().sort({nombre:1}) /* Ordeno por campo nombre de forma ascendente */
db.estudiantes.find().sort({nombre:-1}) /* Ordeno por campo nombre de forma descendente */
db.estudiantes.find().sort({nombre:1, apellido:1}) /* Ordeno por campo nombre y apellido de forma descendente */
db.estudiantes.find().sort({edad:1}) /* Ordeno por campo edad de forma descendente */
db.estudiantes.find({}, {nombre:1, apellido:1}) /* Proyecta para que solamente en la salida se visualice nombre y apellido */
db.estudiantes.find().skip(8) /* Salta 8 documentos */
db.estudiantes.find().limit(5) /* Limita a solo 5 resultados */
/* Buscar el estudiante de mayor edad */
db.estudiantes.find().sort({edad:-1}).limit(1)


/* Actualizar un Documento */
db.estudiantes.updateOne({"_id":ObjectId("698de1d171edf63a1a2c0f72")}, {$set:{nombre:"Laura"}})

/* Actualizar varios Documentos */
db.estudiantes.updateMany({}, {$set:{sexo:"M"}})


/* Incrementar en 1 la edad */
db.estudiantes.updateOne({"_id":ObjectId("698ddbf871edf63a1a2c0f6d")}, {$inc:{edad:1}})

/* Renombrar campo de un Documento */
db.estudiantes.updateOne({"_id":ObjectId("698de1d171edf63a1a2c0f72")}, {$rename:{"nombre":"name", "sexo":"sex"}})

/* Quitar un campo */
db.estudiantes.updateOne({"_id":ObjectId("698de1d171edf63a1a2c0f72")}, {$unset:{"sex":1}})

/* Eliminar un Documento */
db.estudiantes.deleteOne({"_id":ObjectId("698de1d171edf63a1a2c0f72")})

/* Eliminar varios Documentos con una edad de 23 */
db.estudiantes.deleteMany({edad:23})


/* Desafio: Estudiantes
Sobre la base y los datos cargados anteriormente
Insertar cinco documentos más en la colección clientes con los siguientes datos:
{ "nombre" : "Pablo", "edad" : 25 }
{ "nombre" : "Juan", "edad" : 22 }
{ "nombre" : "Lucia", "edad" : 25 }
{ "nombre" : "Juan", "edad" : 29 }
{ "nombre" : "Fede", "edad" : 35 }
Listar todos los documentos de la colección clientes ordenados por edad descendente.
Listar el cliente más joven.
Listar el segundo cliente más joven.
Listar los clientes llamados 'Juan'
Listar los clientes llamados 'Juan' que tengan 29 años.
Listar los clientes llamados 'Juan' ó 'Lucia'.
Listar los clientes que tengan más de 25 años.
Listar los clientes que tengan 25 años ó menos.
Listar los clientes que NO tengan 25 años.
Listar los clientes que estén entre los 26 y 35 años.
Actualizar la edad de Fede a 36 años, listando y verificando que no aparezca en el último listado.
Actualizar todas las edades de 25 años a 26 años, listando y verificando que aparezcan en el último listado.
Borrar los clientes que se llamen 'Juan' y listar verificando el resultado.
Eliminar además todos los documentos de estudiantes que hayan quedado con algún valor. */

db.clientes.insertMany([
    { "nombre" : "Pablo", "edad" : 25 },
    { "nombre" : "Juan", "edad" : 22 },
    { "nombre" : "Lucia", "edad" : 25 },
    { "nombre" : "Juan", "edad" : 29 },
    { "nombre" : "Fede", "edad" : 35 }
])

/* Listar todos los documentos de la colección clientes ordenados por edad descendente. */
db.clientes.find().sort({edad:-1})

/* Listar el cliente más joven. */
db.clientes.find().sort({edad:1}).limit(1)

/* Listar el segundo cliente más joven. */
db.clientes.find().sort({edad:1}).skip(1).limit(1)

/* Listar los clientes llamados 'Juan' */
db.clientes.find({nombre:"Juan"})

/* Listar los clientes llamados 'Juan' que tengan 29 años. */
db.clientes.find({nombre:"Juan", edad:29})

/* Listar los clientes llamados 'Juan' ó 'Lucia'. */
db.clientes.find({$or:[{nombre:"Juan", nombre:"Lucia"}]})

/* Listar los clientes que tengan más de 25 años. */
db.clientes.find({edad:{$gt:25}})

/* Listar los clientes que tengan 25 años ó menos. */
db.clientes.find({edad:{$lte:25}})

/* Listar los clientes que NO tengan 25 años. */
db.clientes.find({edad:{$ne:25}})

/* Listar los clientes que estén entre los 26 y 35 años. */
db.clientes.find({$and:[{edad:{$gte:26}}, {edad:{$lte:35}}]})

/* Actualizar la edad de Fede a 36 años, listando y verificando que no aparezca en el último listado. */
db.clientes.updateOne({_id:ObjectId("698de90e71edf63a1a2c0f7c")}, {$set:{edad:36}})

/* Actualizar todas las edades de 25 años a 26 años, listando y verificando que aparezcan en el último listado. */
db.clientes.updateMany({edad:25}, {$inc:{edad:1}})

/* Borrar los clientes que se llamen 'Juan' y listar verificando el resultado. */ 
db.clientes.deleteMany({nombre:"Juan"}) /* en SQL sería DELETE FROM clientes WHERE nombre == "Juan" */

/* Eliminar además todos los documentos de estudiantes que hayan quedado con algún valor. */
db.clientes.deleteMany({}) /* en SQL seria DELETE FROM clientes */