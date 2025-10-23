const Cliente = require('../model/Cliente')

const login = async (req,res)=> {
    const valores = req.body

    if(!valores.id || !valores.senha){
        return res.status(400).json({message: 'Para login, insira o id e a senha'})
    }
    try{
        const dados = await Cliente.findByPk(valores.id)

        if(!dados){
            return res.status(404).json({message: 'Cliente não encontrado'})
        }

        if(valores.senha === dados.senha){
            return res.status(200).json({
                message: 'Login realizado',
                statusLog: true,
                nome: dados.nome})
        }else{
            return res.status(401).json({message: 'Senha ou id errados'})
        }

    }catch(err){
        res.status(500).json({error: 'Erro ao fazer o login'})
        console.error('Erro ao fazer o login')
    }
}

module.exports = { login }