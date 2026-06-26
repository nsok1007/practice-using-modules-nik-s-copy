const yargs = require('yargs');
const {hideBin} = require('yargs/helpers');
const chalk = require('chalk');

const argv = yargs(hideBin(process.argv)).argv;
const weatherLocation = argv.city; //.city is what becomes --keyword to trigger parse
console.log(weatherLocation);

console.log(`\nWeather Forecast: ${chalk.bold.blue(weatherLocation)}`);

const forecasts = { //hardcoaded for now 
    STL: "sunshine and high 80s",
    PVD: "rainy and mid 60s",
    Denver: "partly-cloudy and high 70s",
    KSC: "t-storms and mid 80s",
    Reykjavik: "windy and high 50s",
}

// class city{
//     forecast1 = "sunshine and high 80s";
//     forecast2 = "rainy and mid 60s";
//     forecast3 = "partly-cloudy and high 70s";
//     forecast4 = "t-storms and mid 80s";
//     forecast5 = "windy and high 50s";
// }

console.log(chalk.bold(forecasts[weatherLocation])); 