const express = require('express');
const app = express();

app.use(express.urlencoded());
app.set('view engine', 'pug')
app.set('views', './views');

let usuarios = [];

app.get('/usuarios', (req, res) => {
    res.render('listausuarios', {usuarios: usuarios});
})

app.get('/nuevousuario', (req, res) => {
    res.render('form');
})

app.post('/processform', (req, res) => {
    const formulario = req.body;
    const nombre = formulario.nombre;
    usuarios.push(formulario);
    res.send(`Hola, ${nombre}, gracias por registrarte`)
})

app.listen(8080, (req, res) => {
    console.log('Servidor arrancado');
})