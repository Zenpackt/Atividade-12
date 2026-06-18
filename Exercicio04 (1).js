let usuario = prompt("Digite seu usuário:");
let senha = prompt("Digite sua senha:");


if (usuario === "admin" && senha === "12345") {
    console.log("Acesso Liberado! Bem-vindo ao painel.");
     alert(`Acesso Liberado! Bem-vindo ao painel.`)
} else {
    console.log("Acesso Negado! Credenciais inválidas.");
    alert(`Acesso negado! Bem-vindo ao painel.`)
}


