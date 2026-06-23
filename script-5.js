let número = prompt("Informe o número inteiro")

if (número % 3 == 0 && número % 5 == 0) {
    alert("O número multiplos de ambos (3 e 5)")
} else if (número % 3 == 0) {
    alert(" O número é multiplo de 3")
} else if (número % 5 == 0) {
    alert("O número é multiplo de 5") 
} else {
    alert("O número não é multiplo de nenhum deles")
}