//1 
const express = require('express');

//2
require('dotenv').config();

//3
const app = express();

// 6 configurations et middlewares
app.set('view engine', 'ejs'); /// ejs ou bien : mustache, pug
app.set('views', './views'); /// dossier views

// Middleware pour tous ce qui est images , css , js
// middleware static 
app.use(express.static('./public')); /// dossier public

//middleware personnalisé
const disponible = require('./middlewares/disponible');

/// sur toutes les routes
app.use(disponible);

/// 7 routes
///------------------------------- route test -------------------------------///
//app.get('/test', (req, res) => {
  //  res.set('Content-Type', 'text/html; charset=utf-8');
  //  res.send('Hello World! 👋🌍');
//});
///------------------------------- route home -------------------------------///
app.get('/', (req, res) => {
    res.render('home');
});

///------------------------------- route services -------------------------------///
app.get('/services', (req, res) => {
    res.render('services');
});

///------------------------------- route contact -------------------------------///
app.get('/contact', (req, res) => {
    res.render('contact');
});

/*
let date = new Date();
console.log("Full Date : ", date.toString());
console.log("Full Date string : ", date.toDateString());
console.log("Hours : ", date.getHours());
console.log("day : ", date.getDay());
console.log("month : ", date.getMonth());
*/

///------------------------------- fin de page -------------------------------///
//4
const PORT = process.env.PORT;

//5
app.listen(PORT, (err) => {
    err ? console.log(err) : console.log(`👌👌👌 Server is running on port ${PORT}`);
});