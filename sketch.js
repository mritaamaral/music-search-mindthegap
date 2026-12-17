let musica1 = {
  titulo: "Evidências",
  artista: "Chitãozinho & Xororó",
  ano: 1983,
  tocando: false,
};

let musica2 = {
  titulo: "De Janeiro a Janeiro",
  artista: "Roberta Campos",
  ano: 2008,
  tocando: false,
};

let musica3 = {
  titulo: "You Rock My World",
  artista: "Michael Jackson",
  ano: 2001,
  tocando: false,
}

let musica4 = {
  titulo: "thank u, next",
  artista: "Ariana Grande",
  ano: 2019,
  tocando: false,
}

let playlist;
playlist = [musica1, musica2, musica3, musica4];

let inputTitulo;
let inputArtista;
let inputBusca;

function setup() {
  resizeCanvas(800, 800);
  setupCanvas();
  
  inputTitulo = createInput("Titulo");
  inputTitulo.position(50,100);

  inputArtista = createInput("Artista");
  inputArtista.position(260, 100);

  inputBusca = createInput("").style('width', '650px');
  inputBusca.attribute("placeholder", "Buscar");
  inputBusca.position(50,40);
  
  let botaoAdd = createButton("+ Adicionar");
  botaoAdd.position(485,100);
  botaoAdd.mousePressed(adicionarMusica);

  let botaoRemover = createButton("- Remover");
  botaoRemover.position(630,100);
  botaoRemover.mousePressed(removerMusica);

  let botaoTocar = createButton("▶︎");
  botaoTocar.position(400, 690);
  botaoTocar.mousePressed(escolherMusicaParaTocar);
};

function draw() {
  animateCanvas();
  let tamanhoDaPlaylist = playlist.length;
  const posicaoX = 50;
  
  for (let i = 0; i < tamanhoDaPlaylist; i = i + 1) {
    let musica = playlist[i];
    let posicaoY = 200 + (i * 60); 
    let termoBusca;
    termoBusca = inputBusca.value();
    let buscaVazia = termoBusca === "";
    let musicaContemTermo = musica.titulo.toLowerCase().includes(termoBusca);
    
      if (buscaVazia || musicaContemTermo){
        if (musica.tocando === true) {
          stroke(255, 255, 255, 255);   
          strokeWeight(5);                   
        }
        
        rect(posicaoX, posicaoY, 320, 50, 8); 
  
        textSize(16); 
        text(musica.titulo, posicaoX + 20, posicaoY + 22);
  
        textSize(12); 
        text(musica.artista, posicaoX + 20, posicaoY + 40);
    }
  }
};

function adicionarMusica(){
  let tituloInserido = inputTitulo.value();
  let artistaInserido = inputArtista.value();

  let novaMusica = {
    titulo: tituloInserido,
    artista: artistaInserido,
    tocando: false
  };

  playlist.push(novaMusica);

  inputTitulo.value("Titulo");
  inputArtista.value("Artista");
}

function removerMusica(){
  playlist.pop();
  clear();
}

function escolherMusicaParaTocar() { 
    let posicao = prompt("Qual número da fila você quer tocar?");

    if (posicao !== null && posicao !== "") {
        for (let i = 0; i < playlist.length; i = i + 1) {
            playlist[i].tocando = false;
        }

        if (playlist[posicao]) {
            playlist[posicao].tocando = true;
            playSong();  // Função do projeto base que você clonou que executa o áudio
         }
    }
}
