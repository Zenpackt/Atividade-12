
let nota = Number(prompt("Digite a média do aluno (de 0 a 10):"));


if (nota >= 7) {
   
    console.log(`Nota ${nota}. Você está APROVADO! Parabéns!`);
    alert(`Nota ${nota}. Você está APROVADO! Parabéns!` )
} else if (nota >= 5 && nota < 7) {
  
    console.log(`Nota ${nota}. Você está de RECUPERAÇÃO. Estude mais.`);
    alert(`Nota ${nota}. Você está de RECUPERAÇÃO. Estude mais.`)
} else {
  
    console.log(`Nota ${nota}. Você está REPROVADO.`);
    alert(`Nota ${nota}. Você está REPROVADO.`)
}


