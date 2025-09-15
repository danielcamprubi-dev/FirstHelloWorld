function saluda() {

  console.log("Hola món! Has clicat el botó!");
  document.getElementById("pe").innerHTML = "Hola Mon!";

  let nom = document.getElementById("Nom").value;
  let edat = document.getElementById("Edat").value;

  document.getElementById("text").innerHTML = "Hola soc en " + nom +" i tinc "+ edat +" anys";

}