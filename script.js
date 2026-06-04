const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

const textos = [
  "Hola. Mi nombre es On Kawara. Nací en Japón y dediqué gran parte de mi vida a reflexionar sobre el tiempo, la memoria y la existencia humana. A través de mi arte intenté responder una pregunta muy simple: ¿cómo podemos registrar que hemos estado aquí?",
  "Una de mis obras más conocidas fue Today Series, también llamada Date Paintings. En ella pintaba la fecha exacta del día en que realizaba cada obra. No buscaba representar paisajes o personas. Mi objetivo era registrar el paso del tiempo y demostrar que ese día había sido vivido.",
  "También enviaba postales y telegramas. Algunas indicaban la hora en que me levantaba y otras llevaban un mensaje muy sencillo: I Am Still Alive. Con estas acciones convertí momentos cotidianos en obras de arte.",
  "Entre mis obras más importantes se encuentran Today Series, I Got Up, I Am Still Alive y One Million Years. Todas ellas hablan del paso del tiempo y de nuestra presencia en el mundo.",
  "La actividad Silencios que Hablan comparte una idea muy cercana a mi trabajo. Así como yo documenté mi existencia mediante fechas, postales y registros, ustedes pueden representar momentos importantes de sus vidas mediante imágenes, objetos o símbolos. A veces una imagen puede expresar más que muchas palabras.",
  "Cada momento que vivimos deja una huella. El arte nos permite conservar esos recuerdos y compartirlos con los demás. Gracias por acompañarme en este recorrido por mi obra y por mi forma de entender el tiempo."
];

function showSlide(index){
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

function speak(text){
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-ES";
  utterance.rate = 0.86;
  utterance.pitch = 0.8;
  utterance.volume = 1;

  speechSynthesis.speak(utterance);
}

function startPresentation(){
  showSlide(currentSlide);
  speak(textos[currentSlide]);
}

function nextSlide(){
  currentSlide++;
  if(currentSlide >= slides.length){
    currentSlide = 0;
  }
  showSlide(currentSlide);
  speak(textos[currentSlide]);
}

function previousSlide(){
  currentSlide--;
  if(currentSlide < 0){
    currentSlide = slides.length - 1;
  }
  showSlide(currentSlide);
  speak(textos[currentSlide]);
}

document.addEventListener("keydown", (event) => {
  if(event.key === "ArrowRight"){
    nextSlide();
  }
  if(event.key === "ArrowLeft"){
    previousSlide();
  }
  if(event.key === " "){
    startPresentation();
  }
});
