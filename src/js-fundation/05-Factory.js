
//const { getAge, getUUID } = require('./plugins'); 
const buildMakePerson = ({ getUUID,getAge }) => {
    return ({name, birthdate}) => {
        return {
            id: getUUID(),
            name: name,
            birthdate: birthdate,
            age: getAge(birthdate),
        };
    };
};  

//const obj = { name: 'Jezz', birthdate: '2002-01-12' };

//const jezz = buildPerson(obj);
//console.log(jezz);


module.exports = { buildMakePerson };