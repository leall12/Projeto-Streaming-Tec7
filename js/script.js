let imagens = ['img/posteroppenheimer.jpg', 'img/postermissaoimpossivel.png', 'img/postertlou.webp', 'img/posterhotd.jpg', 'img/posterarodadotempo.jpg'];
let Index = 0;

let time = 3000;

function slideShow() {
  document.getElementById('image1').src = imagens[Index];

  Index++;

  if (Index == imagens.length) {
    Index = 0;
  }
  
  setTimeout('slideShow()', time);
}

slideShow();



function validar() {

  let usuario = document.getElementById('usuario').value;
  let senha = document.getElementById('senha').value;

  if (usuario == 'admin' && senha == '123456') {
    window.open('menuA.html');
    window.close('index.html');
  } 
  else {
    alert('Usuário ou senha inválidos');
  }
}

