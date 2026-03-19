let nickname = "Victor";
let Xp = 5200;
let nivel = "";

// Estrutura de decisão para definir o nível do herói
if (Xp < 1000) {
    nivel = "Ferro";
} else if (Xp >= 1001 && Xp <= 2000) {
    nivel = "Bronze";
} else if (Xp >= 2001 && Xp <= 5000) {
    nivel = "Prata";
} else if (Xp >= 5001 && Xp <= 7000) {
    nivel = "Ouro";
} else if (Xp >= 7001 && Xp <= 8000) {
    nivel = "Platina";
} else if (Xp >= 8001 && Xp <= 9000) {
    nivel = "Ascendente";
} else if (Xp >= 9001 && Xp <= 10000) {
    nivel = "Imortal";
} else if (Xp >= 10001) {
    nivel = "Radiante";
}

// Saída no console
console.log("O Herói de nome " + nickname + " está no nível de " + nivel);