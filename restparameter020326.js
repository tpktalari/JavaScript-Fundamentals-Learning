// var args : rest parameter : ...

// problem statement: select multiple countries in a multi select dropdown, without rest apameter, we can only select one country, rest will be ignored. with rest parameter, we can select multiple countries and it will be treated as an array inside the function.
function selectCountry(country){
    console.log('select country :', country);
}

selectCountry("India", "USA", "UK", "Australia"); // only first argument will be considered, rest will be ignored.

console.log("--------------------");
// with rest parameter, we can pass any number of arguments to the function and it will be treated as an array inside the function.
function selectCountries(...countries){
    console.log('select countries :', countries);
    console.log(countries.length);
}

selectCountries("India", "USA", "UK", "Australia"); // all arguments will be considered and treated as an array.    

console.log("-----------------------");

