let res = document.getElementById('res')
let cadSuco = document.getElementById('cadSuco')
let lisSuco = document.getElementById('lisSuco')
let resLis = document.getElementById('resLis')

let statusLog = localStorage.getItem('statusLog')
console.log(statusLog)

if(statusLog === "true"){
    lisSuco.addEventListener('click', (e)=> {
        e.preventDefault()

        fetch(`http://localhost:3000/suco?statusLog=${statusLog}`)
        .then(resp => resp.json())
        .then(dados => {
            resLis.innerHTML = ''
            resLis.innerHTML += `<table> 
                                    ${gerarTabela(dados)}
                                    </table>`
        })
        .catch((err)=> {
            console.error('Erro ao listar os dados', err)
        })
    })
}else{
    location.href = '../index.html'
}

function gerarTabela(dados){
    console.log(dados)
    let tab = `
        <thead>
            <th>Marca</th>
            <th>Sabor</th>
            <th>Preço</th>
            <th>Quantidade</th>
        </thead>`

    dados.forEach(dad => {
       tab += `
                        <tr>
                            <td>${dad.marca}</td>
                            <td>${dad.sabor}</td>
                            <td>${dad.preco}</td>
                            <td>${dad.quantidade}</td>
                        </tr>
            `
        })
        tab += `</tbody>`
        return tab
}

cadSuco.addEventListener('click', (e)=>{
    e.preventDefault()

    let marca = document.getElementById('marca').value
    let sabor = document.getElementById('sabor').value
    let preco = Number(document.getElementById('preco').value)

    const valores = {
        marca: marca,
        preco: preco,
        sabor: sabor
    }

    fetch(`http://localhost:3000/suco?statusLog=${statusLog}`, {
        method: 'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados => {
        console.log(dados)
        res.innerHTML = ''
        res.innerHTML += `Código: ${dados.id} <br>`
        res.innerHTML += `Sabor: ${dados.sabor} <br>`
        res.innerHTML += `Preço: ${dados.preco} <br>`
        res.innerHTML += `Marca: ${dados.marca} <br>`

    })
    .catch((err)=>{
        console.error('Erro ao cadastrar o suco!',err)
    })
})