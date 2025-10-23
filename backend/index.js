const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')
const hostname = 'localhost'
const PORT = 3000

const authMiddleware = require('./middleware/auth.middleware')

const authController = require('./controller/auth.controller')
const clienteController = require('./controller/cliente.controller')
const sucoController = require('./controller/suco.controller')
const estoqueController = require('./controller/estoque.controller')

//Middleware
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

//Rotas Públicas
app.post('/cliente', clienteController.cadastrar)
app.post('/login', authController.login)

app.get('/', (req,res) => {
    res.status(200).json({message: 'Aplicação rodando'})
})

//Rotas Privadas
app.use(authMiddleware)

app.put('/cliente/:id', clienteController.atualizar)
app.delete('/cliente/:id', clienteController.apagar)

app.post('/suco', sucoController.cadastrar)
app.get('/suco', sucoController.listar)
app.put('/suco/:id', sucoController.atualizar)
app.delete('/suco/:id', sucoController.apagar)
app.post('/suco/consultar', sucoController.consultar)

app.post('/estoque', estoqueController.cadastrar)

//Conexão
conn.sync()
.then(()=> {
    app.listen(PORT, hostname, () => {
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=> {
    console.log('Erro ao rodar', err)
})