let res = document.getElementById('res')

let cadCli = document.getElementById('cadCli')

cadCli.addEventListener('click', (e)=> {
    e.preventDefault()

    let nome = document.getElementById('nome').value
    let email = document.getElementById('email').value
    let senha = document.getElementById('senha').value

    const valores = {
        nome:nome,
        email: email,
        senha:senha
    }
    
    fetch(`http://localhost:3000/cliente`, {
        method: 'POST',
        headers: {'Content-Type' : 'application/json' },
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados => {
        console.log(dados)
        res.innerHTML = ''
        res.innerHTML += `Código: ${dados.id} <br>`
        res.innerHTML += `Nome: ${dados.nome} <br>`
        res.innerHTML += `Email: ${dados.email}`

    })
    .catch((err)=> {
        console.error('Erro no cadastrar', err)
    })
})