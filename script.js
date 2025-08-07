'use strict'

let slideAtual = 0
let slides = []

async function imagensSenai(){
    const url =  'https://slides-api-1.onrender.com/Fotos'

    //Fetch conversa com o back - faz requisições
    const response = await fetch(url)
    const data = await response.json()

    return data
}

//Busca as imagens e legendas
function criarImagem(link){
    const galeria = document.getElementById('galeria')
    const novaImg = document.createElement('img')
    const legenda = document.createElement('h3')
    
    novaImg.src = link.imagem
    
    legenda.textContent = link.legenda

    galeria.appendChild(novaImg)
    galeria.appendChild(legenda)
}

async function preencherFotos(){
    const fotos = await imagensSenai()
    const galeria = document.getElementById('galeria')
    galeria.replaceChildren('')

    fotos.forEach (criarImagem)
}

preencherFotos()