function toggleLogin(){
  let login=document.getElementById("login");
  login.style.display=(login.style.display==="flex")?"none":"flex";
}

function goStep(n){
  document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
  document.getElementById('step'+n).classList.add('active');
}


function validarPaso2(){
  let email=document.getElementById("email").value;
  let pass=document.getElementById("pass").value;
  let error=document.getElementById("errorLogin");

  if(email==="" || pass===""){
    error.innerHTML="❌ Completa todos los campos";
    return;
  }

  if(!email.includes("@") || !email.includes(".")){
    error.innerHTML="❌ Correo inválido";
    return;
  }

  if(pass.length<8){
    error.innerHTML="❌ La contraseña debe tener mínimo 8 caracteres";
    return;
  }

  error.innerHTML="";
  goStep(3);
}

function finish(){
  let name=document.getElementById("nickname").value;
  if(name===""){
    alert("Escribe tu nombre");
    return;
  }

  alert("¡Bienvenido "+name+"!");
  document.getElementById("login").style.display="none";
}

function mostrar(id){
  document.querySelectorAll('.section').forEach(sec=>sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function suscribirse(){
  let email=document.getElementById("subsEmail").value;
  let mensaje=document.getElementById("mensaje");

  if(email==="" || !email.includes("@") || !email.includes(".")){
    mensaje.innerHTML="❌ Ingresa un correo válido";
    mensaje.style.color="red";
  }else{
    mensaje.innerHTML="✅ ¡Suscripción exitosa!";
    mensaje.style.color="green";
  }
}

function seleccionarPlan(plan) {
  localStorage.setItem("planSeleccionado", plan);
  window.location.href = "formulario.html";
}




function abrirModal(nombre, img, info) {
  document.getElementById("modal").style.display = "block";

  document.getElementById("modal-nombre").innerText = nombre;
  document.getElementById("modal-img").src = img;
  document.getElementById("modal-info").innerText = info;
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function(e) {
  const modal = document.getElementById("modal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
}




function toggleCard(btn){

  const card = btn.parentElement;

  // Cerrar otras tarjetas (opcional pero más pro)
  document.querySelectorAll(".dash-card").forEach(c => {
    if(c !== card){
      c.classList.remove("active");
      c.querySelector("button").innerText = "Ver más";
    }
  });

  // Abrir/cerrar la actual
  card.classList.toggle("active");

  // Cambiar texto del botón
  btn.innerText = card.classList.contains("active")
    ? "Ver menos"
    : "Ver más";
}