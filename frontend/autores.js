const API_URL = 'http://localhost:3000/autores'

const formAutores = document.getElementById("form-autor")
const inputNome = document.getElementById("nome")
const inputNacionalidade = document.getElementById("nacionalidade")
const inputAnoNascimento = document.getElementById("ano_nascimento")
const listaAutores = document.getElementById("lista-autores")
const botaoAtualizar = document.getElementById("botao-atualizar")
const mensagem = document.getElementById("mensagem")

let autorEmEdicao = null

async function buscarAutores() {
    try{
        const resposta = await fetch(API_URL)
        if(!resposta.ok){
            throw new Error("Não foi possivel buscar os autores")
        }
        const autores = await resposta.json()
        mostrarAutores(autores)
    }catch(erro){
        mostrarMensagem(erro.message, 'erro')
    }
}

function mostrarAutores(autores){
    listaAutores.innerHTML = ''
    if(autores.lenght === 0){
        listaAutores.innerHTML = `
        <tr class="linha-vazia">
            <td colspan=6>
                Nenhum autor cadastrado
            </td>
        </tr>
        `
        return
    }
    autores.forEach((autor) =>{
        const linha = document.createElement("tr")
        linha.innerHTML = `
        <td>${autor.id}</td>
            <td>${autor.nome}</td>
            <td>${autor.nacionalidade}</td>
            <td>${autor.ano_nascimento}</td>
            
            <td>
            <button class="botao botao-editar" onclick="editarAutor(${autor.id})"> Editar </button>
            <button class="botao botao-excluir" onclick="excluirAutor(${autor.id})"> Excluir </button>
            </td>
        `

        listaAutores.appendChild(linha)
    })
    
}

async function cadastrarAutore(event) {
    event.preventDefault()

    const autor ={
        nome: inputNome.value,
        nacionalidade: inputNacionalidade.value,
        ano_nascimento: Number(inputAnoNascimento.value)
    }
    try{
        if(autorEmEdicao !== null){
            await atualizarAutores(autorEmEdicao, autor)
            return
        }
        const resposta = await fetch(API_URL, {
        method: 'POST',
        headers:{
            'Content-type': 'application/json'
        },
        body: JSON.stringify(autor)
    })
        if(!resposta.ok){
            const erro = await resposta.josn()//caso de erro na requisção
            throw new Error(erro.message || 'Não foi possivel cadastrar o autor')
        }
        mostrarMensagem('Autor cadastrado com sucesso', 'sucesso')
        formAutores.reset()
        buscarAutores()

    }catch(erro){
        mostrarMensagem(erro.message, 'erro')
    }
}

async function editarAutor(id) {
    try{
        const resposta = await fetch(`${API_URL}/${id}`)
        if(!resposta.ok){
            throw new Error('Autor não encontrado')
        }
        const autor = await resposta.json()

        inputNome.value = autor.nome
        inputNacionalidade.value = autor.nacionalidade
        inputAnoNascimento.value = autor.ano_nascimento

        autorEmEdicao = id
        document.querySelector("#botao-salvar").textContent = 'Salvar Alterações'
    }catch(erro){
        mostrarMensagem(erro.message, 'erro')
    }
}

async function atualizarAutores(id, autor) {
    try{
        const resposta = await fetch(`${API_URL}/${id}`,{
            method: 'PUT',
            headers: {
            'Content-type': 'application/json'
            },
            body: JSON.stringify(autor)
        })
        if(!resposta.ok){
            const erro= await resposta.json()
            throw new Error(erro.message || 'Não foi possivel atualizar o autor')
        }
        mostrarMensagem('Autor atualizado com sucesso', 'sucesso')

        autorEmEdicao = null

        formAutores.reset()

        document.querySelector("#botao-salvar").textContent = 'Cadastrar Autor'
    }catch(erro){
        mostrarMensagem(erro.message, 'erro')
    }
}

async function excluirAutor(id) {
    const confirmar = confirm("Deseja realmente excluir este autor?")
    if(!confirmar){
        return
    }
    try{
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })
        mostrarMensagem("Autor excluido com sucesso", 'sucesso')
        buscarAutores()
    }catch(erro){
        mostrarMensagem(erro.message, 'erro')
    }
}













function mostrarMensagem(texto, tipo){
    mensagem.textContent = texto
    mensagem.className = 'mensagem'
    if(tipo === 'sucesso'){
        mensagem.classList.add('mensagem-sucesso')
    }else{
        mensagem.classList.add('mensagem-erro')
    }
    setTimeout(()=>{
        mensagem.className = 'Mensagem'
        mensagem.textContent = '';
    }, 3000)
}







formAutores.addEventListener('submit', cadastrarAutore)
botaoAtualizar.addEventListener('click', buscarAutores)
buscarAutores()