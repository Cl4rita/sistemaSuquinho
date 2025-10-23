let res = document.getElementById('res')
let atuaSuco = document.getElementById('atuaSuco')
let apagSuco = document.getElementById('apagSuco')
let resApg = document.getElementById('resApg')

const statusLog = localStorage.getItem('statusLog')

if(statusLog === "true"){
    atuaSuco.addEventListener('click', (e)=> {
    e.preventDefault()
    
    let id = Number(document.getElementById('id').value)
    let marca = document.getElementById('marca').value
    let sabor = document.getElementById('sabor').value
    let preco = Number(document.getElementById('preco').value)

    const valores = {
        marca: marca,
        preco: preco,
        sabor: sabor
    }

    fetch(`http://localhost:3000/suco/${id}?statusLog=${statusLog}`, {
        method: 'PUT',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify(valores)
    })
    .then(resp => resp.json())
    .then(dados => {
        console.log(dados)
        res.innerHTML = ''
        res.innerHTML += dados.message

    })
    .catch((err)=>{
        console.error('Erro ao atualizar',err)
    })
})
    apagSuco.addEventListener('click', (e)=>{
        e.preventDefault()
        const id = Number(document.getElementById('ids').value)
    
        resApg.innerHTML = ''
    
        fetch(`http://localhost:3000/suco/${id}?statusLog=${statusLog}`,{
            method: 'DELETE',
            headers: {
                'Content-Type':'application/json'
            }
        })
        .then(resp => {
            if(resp.status === 204){
                resApg.innerHTML += 'Dados apagados com sucesso'
            }else{
                resApg.innerHTML += 'Suco não encontrado'
            }
        })
        .catch((err)=>{
            console.error('Erro ao apagar',err)
        })
    })
}else{
    location.href = '../index.html'
}
