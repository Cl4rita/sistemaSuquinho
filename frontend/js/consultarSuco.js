const conSuco = document.getElementById('conSuco')
let res = document.getElementById('res')

let statusLog = localStorage.getItem('statusLog')

conSuco.addEventListener('click', (e) =>{
    e.preventDefault()

    let marca = document.getElementById('marca').value

    const valores = {
        marca: marca
    }
    fetch(`http://localhost:3000/suco/consultar?statusLog=${statusLog}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados =>{

        res.innerHTML = ''
        res.innerHTML += `Código: ${dados.id} <br>`
        res.innerHTML += `Sabor: ${dados.sabor} <br>`
        res.innerHTML += `Preço: ${dados.preco} <br>`
        res.innerHTML += `Marca: ${dados.marca} <br>`
        res.innerHTML += `Quantidade: ${dados.quantidade} <br>`
    })
    .catch((err)=> {
        console.error('Erro no consultar', err)
    })
})