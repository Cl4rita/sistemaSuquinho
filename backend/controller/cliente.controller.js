const Cliente = require('../model/Cliente')

const cadastrar = async (req,res)=> {
    const valores = req.body

    if(!valores.nome || !valores.email || !valores.senha){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    try{
        const dados = await Cliente.create(valores)
        res.status(201).json('Cliente cadastrado', dados)
    }catch(err){
        res.status(500).json({error: 'Erro ao cadastrar'})
        console.error('Erro ao cadastrar: ', err)
    }
}
const atualizar = async (req,res)=> {
    const valores = req.body
    const id = req.params.id

    if(!valores.nome || !valores.email || !valores.senha){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    let dados = await Cliente.findByPk(id)
    try{
        if(dados){
            await Cliente.update(valores, {where: {id:id}})
            dados = await Cliente.findByPk(id)
            res.status(200).json({message:'Cliente atualizado', dados})
        }else{
            res.status(404).json({message: 'Dados não encontrados'})
        }
    }catch(err){
        res.status(500).json({error: 'Erro ao atualizar'})
        console.error('Erro ao atualizar: ', err)
    }
}
const apagar = async (req,res)=> {
    const id = req.params.id

    let dados = await Cliente.findByPk(id)
    try{
        if(dados){
            await Cliente.destroy({where: {id:id}})
            res.status(204).json({message:'Cliente apagado', dados})
        }else{
            res.status(404).json({message: 'Dados não encontrados'})
        }
    }catch(err){
        res.status(500).json({error: 'Erro ao apagar'})
        console.error('Erro ao apagar: ', err)
    }
}

module.exports = { cadastrar, atualizar, apagar }