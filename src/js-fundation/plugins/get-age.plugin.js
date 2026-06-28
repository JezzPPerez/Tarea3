const getAgePlugin = require ('get-age');

const getAge =  (birthdate) => {
    if (!birthdate) return new Error('Birth date is required');

    return getAgePlugin(birthdate);

}

module.exports = {getAge,
};