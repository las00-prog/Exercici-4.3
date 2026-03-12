
    function calcular() {
      let nota = parseFloat(document.getElementById("nota").value);

      if (isNaN(nota) || nota < 0 || nota > 10) {
        document.getElementById("resultado").innerHTML = "Nota no valida";
      } else if (nota < 5) {
        document.getElementById("resultado").innerHTML = "SUSPENDIDO";
      } else if (nota < 6) {
        document.getElementById("resultado").innerHTML = "SUFICIENTE";
      } else if (nota < 7) {
        document.getElementById("resultado").innerHTML = "BIEN";
      } else if (nota < 9) {
        document.getElementById("resultado").innerHTML = "NOTABLE";
      } else {
        document.getElementById("resultado").innerHTML = "EXCELLENTE";
      }
    }

