//CommonJS = Every File is a module(by Default)
//Modules  = Encapsulated Code (only Share Minimum)
const names = require('./4-names');
const sayHi = require('./5-utils');
const data =  require('./6-alternative-flavor');
require('./7-mind-grenade');
console.log(names);
console.log(data)

sayHi('Susan');
sayHi(names.Ganesh);
sayHi(names.Walter);