let idadePessoa = -19
if (idadePessoa < 16) {
  console.log("Não vota!");
} else if (idadePessoa < 18 || idadePessoa >= 65) {
  console.log("opcional");
}else {
    console.log("Voto obrigatorio")
}
