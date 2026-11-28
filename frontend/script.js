const API_URL = 'http://localhost:3000/autores'

const res = document.getElementById('res')
const btn = document.getElementById('btn')
let input = document.getElementById('input')
function mensagem(msg){
    alert(msg)
}
async function buscarAutores() {
    try{
        const resposta = await fetch(API_URL);
        if(!resposta.ok){ //se ocorrer erro o codigo ja para aqui
            throw new Error('Não foi possivel buscar os livros')
        }

        const autores = await resposta.json() //transformando resposta em json
        
        res.textContent = autores[0].nome, autores[0].id
    }catch(erro){
        mensagem('erro');
    }
}

async function cadastrarLivro(e) {
    e.preventDefault()
}


buscarAutores()