const imagemExibida = document.getElementById("imagem-exibida");
const btnPaisagem1 = document.getElementById("paisagem1");
const btnPaisagem2 = document.getElementById("paisagem2");
const btnPaisagem3 = document.getElementById("paisagem3");

btnPaisagem1.addEventListener('click', () => {
    imagemExibida.src = 'assets/paisagem1.jpg';
});

btnPaisagem2.addEventListener('click',()=>{
    imagemExibida.src = 'assets/paisagem2.jpg';
})

btnPaisagem3.addEventListener('click',()=>{
    imagemExibida.src = 'assets/paisagem3.jpg';
})
