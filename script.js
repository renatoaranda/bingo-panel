var lastNumbers = [];
const sintese = window.speechSynthesis;
const seletor = document.getElementById("seletorVoz");
const aviso = document.getElementById("aviso");

function blink(item){
  let count = 0;
  const intervalId = setInterval(function() {
    item.style.visibility = (item.style.visibility === "hidden" ? "visible" : "hidden");
    if (count++ === 7) {
      clearInterval(intervalId);
    }
  }, 400);
}

function acharLetra(valor) {
  switch (true) {
    case valor < 16:
      return "B";
    case valor > 15 && valor < 31:
      return "I";
    case valor > 30 && valor < 46:
      return "N";
    case valor > 45 && valor < 61:
      return "G";
    case valor > 60 && valor < 76:
      return "O";
  }
}

function textoZueira(texto){
  switch (texto) {
    case "01":
      return "começou o bingo 01";
    case "12":
      return "douze";
    case "14":
      return "quatorze";
    case "22":
      return "dois patinhos na lagoa 22";
    case "25":
      return "é natal 25";
    case "33":
      return "a idade de cristo 33";
    case "51":
      return "uma boa ideia 51";
      case "69":
      return "meia nove 69";
    default:
      return texto;
  }
}

function falar(texto) {
  if (document.getElementById("autoSpeak").checked) {

      texto = textoZueira(texto);
      const vozEscolhida = sintese.getVoices().find(
        //voz => voz.name === seletor.value
        voz => voz.name === "Google português do Brasil"
      );

      if (!vozEscolhida) {
        aviso.textContent = "Escolha uma voz disponível antes de reproduzir.";
        return;
      }

      sintese.cancel();

      const fala = new SpeechSynthesisUtterance(texto);
      fala.voice = vozEscolhida;
      fala.lang = vozEscolhida.lang;
      sintese.speak(fala);
    } 
  }


function color(valor) {

  var number = document.getElementById("lastNumber");
  var item = document.getElementById(valor);
  
  if (item.style.color != 'white') {
    item.style.backgroundColor = 'black';
    item.style.color = 'white';
      
    if (valor != "linha" && valor != "cartela") {
      blink(item);
        
      if(lastNumbers.length = 5){
        lastNumbers.pop();
      }
      lastNumbers.splice(0,0,valor); 
    }
      else {
          document.getElementById("linha").style.visibility = "hidden";
          document.getElementById("cartela").style.visibility = "hidden";
          document.getElementById(valor).style.visibility = "visible";
      }
  }
  else {
    if (valor != "linha" && valor != "cartela") {
      let index = lastNumbers.indexOf(valor);
      if (index > -1) {
          lastNumbers.splice(index, 1);
      }
    }
      else {
          document.getElementById("linha").style.visibility = "visible";
          document.getElementById("cartela").style.visibility = "visible";
      }
    item.style.backgroundColor = 'white';
    item.style.color = 'lightgray';
  }
  number.innerHTML = lastNumbers.toString().replaceAll(',',' ');
  
  falar(acharLetra(valor));
  setTimeout(() => {falar(valor);}, 1500);
  
}

