const os = require('os');

//info about current user
const user = os.userInfo()
console.log(user);

//Method returns the systme update time in seconds
console.log(`The System Update time is ${os.uptime()} Seconds`);

const currentos = {
    name: os.type(),
    release: os.release(),
    totalmem: os.totalmem(),
    freemem: os.freemem()
}
console.log(currentos);