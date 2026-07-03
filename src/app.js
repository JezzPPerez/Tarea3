const { getAge, getUUID } = require('./js-fundation/plugins'); 

const { getPokemonById } = require('./js-fundation/06-promises');


getPokemonById(5)
    .then((pokemon) => console.log({ pokemon }))
    .catch((err) => console.log ('poquemon no encontrado tilin unu'))
    .finally( () => console.log ('finalmente'));



//!Referencia a la funcion Factory uso de dependencias

//const { buildMakePerson } = require('./js-fundation/05-Factory');


//const makePerson = buildMakePerson({ getUUID, getAge });


//const obj = { name: 'Jezz', birthdate: '2002-01-12' };


//const jezz = makePerson(obj);
//console.log(jezz);



// const { emailTemplate } = require ('./js-fundation/01-template'); // importaciones de modulos de node.js
// require ('./js-fundation/02-destructuring'); // importaciones de modulos de node.js

// console.log(emailTemplate);

// const id = 3;

// const { getUserById } = require('./js-fundation/03-callbacks');
// const { getUserById } = require('./js-fundation/04-arrow');

// getUserById(id, (error, usuario) => {
//     if (error) {
//         throw new Error(error);
//     }
//     console.log(usuario);
// });