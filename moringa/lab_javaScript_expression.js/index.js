// Rome 30-Day Temperature Average Calculation
// This section defines the initial temperature data.
// Temperatures are mixed between Fahrenheit (F) and Celsius (C).
// Initial Temperature Data Variables (30 Days)

// Days in Fahrenheit (F)
const day1TempF = 32;
const day3TempF = 70;
const day5TempF = 80;
const day7TempF = 72;
const day9TempF = 68;
const day11TempF = 75;
const day13TempF = 82;
const day15TempF = 65;
const day17TempF = 77;
const day19TempF = 78;
const day21TempF = 73;
const day23TempF = 79;
const day25TempF = 71;
const day27TempF = 74;
const day29TempF = 76;

// Days in Celsius (C)
const day2TempC = 25;
const day4TempC = 18;
const day6TempC = 15;
const day8TempC = 28;
const day10TempC = 20;
const day12TempC = 23;
const day14TempC = 30;
const day16TempC = 22;
const day18TempC = 26;
const day20TempC = 24;
const day22TempC = 21;
const day24TempC = 27;
const day26TempC = 19;
const day28TempC = 17;
const day30TempC = 29;

// --- Temperature Conversion ---

// Conversion Formulas:
let Celcius = (fahrenheit - 32) * 5 / 9
let Fahrenheit = (Celcius * 9 / 5) + 32

//Convert all Celsius (C) temperatures to Fahrenheit (F)
 //consistent list in Fahrenheit.
const day2TempF = (day2TempC * 9 / 5) + 32;
const day4TempF = (day4TempC * 9 / 5) + 32;
const day6TempF = (day6TempC * 9 / 5) + 32;
const day8TempF = (day8TempC * 9 / 5) + 32;
const day10TempF = (day10TempC * 9 / 5) + 32;
const day12TempF = (day12TempC * 9 / 5) + 32;
const day14TempF = (day14TempC * 9 / 5) + 32;
const day16TempF = (day16TempC * 9 / 5) + 32;
const day18TempF = (day18TempC * 9 / 5) + 32;
const day20TempF = (day20TempC * 9 / 5) + 32;
const day22TempF = (day22TempC * 9 / 5) + 32;
const day24TempF = (day24TempC * 9 / 5) + 32;
const day26TempF = (day26TempC * 9 / 5) + 32;
const day28TempF = (day28TempC * 9 / 5) + 32;
const day30TempF = (day30TempC * 9 / 5) + 32;


function FahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}
//to get a consistent list in Celsius.
const day1TempC = (day1TempF - 32) * 5 / 9;
const day3TempC = (day3TempF - 32) * 5 / 9;
const day5TempC = (day5TempF - 32) * 5 / 9;
const day7TempC = (day7TempF - 32) * 5 / 9;
const day9TempC = (day9TempF - 32) * 5 / 9;
const day11TempC = (day11TempF - 32) * 5 / 9;
const day13TempC = (day13TempF - 32) * 5 / 9;
const day15TempC = (day15TempF - 32) * 5 / 9;
const day17TempC = (day17TempF - 32) * 5 / 9;
const day19TempC = (day19TempF - 32) * 5 / 9;
const day21TempC = (day21TempF - 32) * 5 / 9;
const day23TempC = (day23TempF - 32) * 5 / 9;
const day25TempC = (day25TempF - 32) * 5 / 9;
const day27TempC = (day27TempF - 32) * 5 / 9;
const day29TempC = (day29TempF - 32) * 5 / 9;
// Total Temperature Summation (Fahrenheit and Celsius) 

// Sum all 30 days of temperatures in Fahrenheit (F)
const tot_temperature_in_celsius =
  day1TempC + day2TempC + day3TempC + day4TempC + day5TempC +
  day6TempC + day7TempC + day8TempC + day9TempC + day10TempC +
  day11TempC + day12TempC + day13TempC + day14TempC + day15TempC +
  day16TempC + day17TempC + day18TempC + day19TempC + day20TempC +
  day21TempC + day22TempC + day23TempC + day24TempC + day25TempC +
  day26TempC + day27TempC + day28TempC + day29TempC + day30TempC;

// Average Temperature Calculation (Fahrenheit and Celsius) 

const numberOfDays = 30; 
const average_temparature_in_celcius = tot_temparature_in_celcius / numberOfDays;
console.log(average_temparature_in_celcius); 
// output the average temparature
console.log("the average temperature in Celcius is: " + average_temparature_in_celcius.toFixed(2) + " celcius");

// Average Temperature Calculation (Fahrenheit and Celsius)

const numberOfDays = 30; 
// Constant for the divisor

// Calculate the average in Fahrenheit
const avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / numberOfDays;

// Calculate the average in Celsius
const averageTemperatureInCelcius = tot_temperature_in_celsius / numberOfDays;
console.log(averageTemperatureInCelcius);
return averageTemperatureInCelcius;
