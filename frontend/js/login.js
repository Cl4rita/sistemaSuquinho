let res = document.getElementById('res')
let nomeCli = document.getElementById('nomeCli')

let login = document.getElementById('login')
let logout = document.getElementById('logout')

login.addEventListener('click', (e)=> {
    e.preventDefault()

    let id = Number(document.getElementById('id').value)
    let senha = document.getElementById('senha').value

    const valores = {
        id:id,
        senha:senha
    }
    
    fetch(`http://localhost:3000/login`, {
        method: 'POST',
        headers: {'Content-Type' : 'application/json' },
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados => {
        console.log(dados)
        
        localStorage.setItem('Nome', dados.nome)
        localStorage.setItem('statusLog', dados.statusLog)
        
        nomeCli.innerHTML = dados.nome
        
        res.innerHTML = ''
        res.innerHTML += dados.message

    })
    .catch((err)=> {
        console.error('Erro no login', err)
    })
})

logout.addEventListener('click', (e)=> {
    localStorage.clear()
})