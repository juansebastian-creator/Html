let contador = 0;

function mostrar() {
  const num = document.getElementById("num");
  num.innerHTML = contador;
  if (contador == 10) {
    num.style.color = "red";
  } else {
    num.style.color = "black";
  }
}

function sumar() {
  contador+1;
  mostrar();
}

function restar() {
  contador-1;
  mostrar();
}
