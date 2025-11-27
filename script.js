// Selecionando elementos
const carouselImages = document.querySelector('.carousel-images');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let index = 0; // Começar na primeira imagem

// Função para mudar a imagem no carrossel
function changeImage() {
  const totalImages = document.querySelectorAll('.carousel-images img').length;
  carouselImages.style.transform = `translateX(${-index * 100}%)`;
}

// Evento para ir para a imagem anterior
prevBtn.addEventListener('click', () => {
  const totalImages = document.querySelectorAll('.carousel-images img').length;
  index = (index === 0) ? totalImages - 1 : index - 1; // Se estiver na primeira imagem, vai para a última
  changeImage();
});

// Evento para ir para a próxima imagem
nextBtn.addEventListener('click', () => {
  const totalImages = document.querySelectorAll('.carousel-images img').length;
  index = (index === totalImages - 1) ? 0 : index + 1; // Se estiver na última imagem, vai para a primeira
  changeImage();
});

// Função para avançar a imagem automaticamente a cada 5 segundos
setInterval(() => {
    const totalImages = document.querySelectorAll('.carousel-images img').length;
    index = (index === totalImages - 1) ? 0 : index + 1;
    changeImage();
}, 5000); // Mudar a imagem a cada 5 segundos
