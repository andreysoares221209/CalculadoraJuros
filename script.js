function calcularJuros() {

  let capital = Number(document.getElementById("capital").value);
  let taxa = Number(document.getElementById("taxa").value) / 100;
  let tempo = Number(document.getElementById("tempo").value);
  let resultado = document.getElementById("resultado");

  let tipo = document.getElementById("tipo").value;
  let montante, juros;

  if (capital <= 0 || taxa <= 0 || tempo <= 0) {

    resultado.textContent =
      "Erro: os valores devem ser maiores que zero.";
    return;
  }

  if (tipo === "simples") {

    juros = capital * taxa * tempo;
    montante = capital + juros;

  } else {

    montante = capital * (1 + taxa) ** tempo;
    juros = montante - capital;
  }

  resultado.textContent =
    `Juros: R$ ${juros.toFixed(2)} | Montante final: R$ ${montante.toFixed(2)}`;
}

function limparCalculos() {

  document.getElementById("capital").value = "";
  document.getElementById("taxa").value = "";
  document.getElementById("tempo").value = "";
  document.getElementById("resultado").textContent = "";
}