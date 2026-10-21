let dal = 0;



for (let oba = 1; oba <= 5; oba++){
let consumo = parseFloat(prompt(`quantos KWh foram gasto no dia ${oba}?`));
dal = consumo+dal;
}

let cal = dal/5;

console.log(`total gasto nos cinco dias ${dal.toFixed(2)}`);
console.log(`média dos gastos ${cal.toFixed(2)}`);