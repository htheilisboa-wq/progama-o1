let tempAlta = 0;

for (let oba = 1; oba <= 8; oba++){
    let clima = parseFloat(prompt(`qual a temperatura do dia ${oba}`));
    if(clima > 5){
        tempAlta++;
    }else{
    }
}

if(tempAlta > 0){
    console.log(`teve ${tempAlta} vezes que a temperatura passou de 5°C`);
}else{
    console.log(`Não teve nenhuma vez que a temperatura passou de 5°C`);
}