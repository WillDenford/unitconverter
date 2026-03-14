/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn")
const conValue = document.getElementById("con-value")

let conversions = [
  {
    metric: "length",
    units: ["meters", "feet"],
    factor: 3.281
  },
    {
    metric: "volume",
    units: ["liters", "gallons"],
    factor: 0.264
  },
    {
    metric: "mass",
    units: ["kilograms", "pounds"],
    factor: 2.204
  },
]

//const lengthResult = document.getElementById("length-result")
//const volumeResult = document.getElementById("volume-result")
//const massResult = document.getElementById("mass-result")

convertBtn.addEventListener("click", convert)

function convert(){
    const inputValue = Number(conValue.value)

   if (inputValue === 0) {
     return "";
   } else if (isNaN(inputValue)) {
     return "";
   } else {
     //lengthResult.innerHTML = `${inputValue} meters = ${(inputValue * 3.281).toFixed(3)} feet | ${inputValue} feet = ${(inputValue / 3.281).toFixed(3)} meters`;
     //volumeResult.innerHTML = `${inputValue} liters = ${(inputValue * 0.264).toFixed(3)} gallons | ${inputValue} gallons = ${(inputValue / 0.264).toFixed(3)} liters`;
     //massResult.innerHTML = `${inputValue} kilograms = ${(inputValue * 2.204).toFixed(3)} pounds | ${inputValue} pounds = ${(inputValue / 2.204).toFixed(3)} kilograms`;
     for (let i = 0; i < conversions.length; i++){
        const result = document.getElementById(`${conversions[i].metric}-result`)
     
     result.innerHTML = `${inputValue} ${conversions[i].units[0]} = ${(inputValue * conversions[i].factor).toFixed(3)} ${conversions[i].units[1]} | ${inputValue} ${conversions[i].units[1]} = ${(inputValue / conversions[i].factor).toFixed(3)} ${conversions[i].units[0]}`;
     }
   }

   
}