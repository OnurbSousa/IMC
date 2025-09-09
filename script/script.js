document.getElementById("btnCalcular").addEventListener("click", calcularIMC);

function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  if (!peso || !altura || altura <= 0) {
    alert("Por favor, insira valores válidos!");
    return;
  }

  let imc = peso / (altura * altura);
  let resultado = imc.toFixed(2);

  document.getElementById("resultadoIMC").innerText = "Seu IMC é: " + resultado;

  let classificacao = "";
  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 24.9) {
    classificacao = "Peso normal";
  } else if (imc < 29.9) {
    classificacao = "Sobrepeso";
  } else if (imc < 34.9) {
    classificacao = "Obesidade grau I";
  } else if (imc < 39.9) {
    classificacao = "Obesidade grau II";
  } else {
    classificacao = "Obesidade grau III (grave)";
  }

  document.getElementById("classificacao").innerText = classificacao;
}