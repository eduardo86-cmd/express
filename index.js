const express = require('express');/* Importa el paquete Express usando require y lo asigna a 
la constante express. Express es un framework minimalista para crear servidores HTTP en Node.js.*/

const app = express();/*Crea una instancia de la aplicación Express. Esa instancia (app) es la que 
vamos a usar para declarar rutas, middleware y levantar el servidor.*/

const PORT = 3000;/*Define una constante PORT con el número de puerto donde escuchará el servidor 
(en este caso 3000). Es buena práctica usar una variable para poder cambiar el puerto fácilmente o usar 
process.env.PORT en producción*/

app.get('/', (req, res)=>{                 
    res.send('Hola mundo desde Express');
});
/*app.get('/'): registra una ruta HTTP GET para la ruta raíz /.
(req, res) => { ... }: es la función handler que se ejecuta cuando llega una petición GET a /
req (request): contiene información de la petición (query, headers, body, etc.)
res (response): se usa para enviar la respuesta al cliente.
res.send('Hola mundo desde Express');: envía como respuesta la cadena 'Hola mundo desde Express'. 
Express automáticamente establece cabeceras básicas (como Content-Type) cuando usas send.*/

app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
/* app.listen(PORT, () => { ... }): arranca el servidor y pone la app a escuchar en el puerto PORT. 
El segundo parámetro es una función que se ejecuta cuando el servidor ya está corriendo*/ 