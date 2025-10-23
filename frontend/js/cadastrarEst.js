let res = document.getElementById('res')
let cadEst = document.getElementById('cadEst')
let lisEst = document.getElementById('lisEst')
let resLis = document.getElementById('resLis')

let statusLog = localStorage.getItem('statusLog')
console.log(statusLog)

if(statusLog === "true"){
    lisEst.addEventListener('click', (e)=> {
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

cadEst.addEventListener('click', (e)=>{
    e.preventDefault()

    let data = document.getElementById('data').value
    let tipo = document.getElementById('tipo').value
    let idSuco = Number(document.getElementById('idSuco').value)
    let idCliente = Number(document.getElementById('idCliente').value)
    let movimentacao = Number(document.getElementById('movimentacao').value)

    const valores = {
        data: data,
        idCliente: idCliente,
        idSuco: idSuco,
        movimentacao: movimentacao,
        tipo: tipo
    }

    fetch(`http://localhost:3000/estoque?statusLog=${statusLog}`, {
        method: 'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados => {
        if(dados.novaQuantidade === 0){
            alert('Estoque Zerado')
        }

        console.log(dados)
        res.innerHTML = ''
        res.innerHTML += dados.message

    })
    .catch((err)=>{
        console.error('Erro ao cadastrar o estoque!',err)
    })
})