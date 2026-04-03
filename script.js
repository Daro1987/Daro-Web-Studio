const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add("show")
    }

  })
})

document.querySelectorAll(".reveal").forEach(el=>{
  observer.observe(el)
})

const words = [
  "negocios",
  "emprendedores",
  "profesionales",
  "proyectos digitales"
]

let index = 0
const textElement = document.querySelector(".dynamic-text")

function changeWord(){

  index++
  
  if(index >= words.length){
    index = 0
  }

  textElement.textContent = words[index]

}

setInterval(changeWord, 2000)

const toggle = document.querySelector(".menu-toggle")
const menu = document.querySelector(".menu")

toggle.addEventListener("click", () => {

  menu.classList.toggle("active")

})

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if(form){

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = new FormData(form);

    try{

      const response = await fetch("https://formspree.io/f/mlgpwrga", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if(response.ok){

        status.innerHTML = "✅ Mensaje enviado correctamente";
        status.style.color = "#22c55e";

        form.reset();

      } else {

        status.innerHTML = "❌ Error al enviar. Intentá de nuevo";
        status.style.color = "#ef4444";

      }

    } catch(error){

      status.innerHTML = "❌ Error de conexión";
      status.style.color = "#ef4444";

    }

  });

}