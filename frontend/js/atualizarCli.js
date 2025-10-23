let res = document.getElementById('res')
let atuaCli = document.getElementById('atuaCli')
let apagCli = document.getElementById('apagCli')
let resApg = document.getElementById('resApg')

const statusLog = localStorage.getItem('statusLog')

if(statusLog === "true"){
    atuaCli.addEventListener('click', (e)=> {
        e.preventDefault()
        
        let id = Number(document.getElementById('id').value)
        let nome = document.getElementById('nome').value
        let email = document.getElementById('email').value
        let senha = document.getElementById('senha').value
    
        const valores = {
            nome:nome,
            email: email,
            senha:senha
        }
        
        fetch(`http://localhost:3000/cliente/${id}?statusLog=${statusLog}`, {
            method: 'PUT',
            headers: {'Content-Type' : 'application/json' },
            body: JSON.stringify(valores)
        })
        .then(resp => resp.json())
        .then(dados => {
            console.log(dados)
            res.innerHTML = ''
            res.innerHTML += dados.message
    
        })
        .catch((err)=> {
            console.error('Erro no atualizar', err)
        })
    })
    apagCli.addEventListener('click', (e)=>{
        e.preventDefault()
        const id = Number(document.getElementById('ids').value)
    
        resApg.innerHTML = ''
    
        fetch(`http://localhost:3000/cliente/${id}?statusLog=${statusLog}`,{
            method: 'DELETE',
            headers: {
                'Content-Type':'application/json'
            }
        })
        .then(resp => {
            if(resp.status === 204){
                resApg.innerHTML += 'Dados apagados com sucesso'
            }else{
                resApg.innerHTML += 'Cliente não encontrado'
            }
        })
        .catch((err)=>{
            console.error('Erro ao apagar',err)
        })
    })
}else{
    location.href = '../index.html'
}
