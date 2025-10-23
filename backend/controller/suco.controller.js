const Suco = require('../model/Suco')

const cadastrar = async (req,res)=> {
    const valores = req.body

    if(!valores.sabor || !valores.preco || !valores.marca){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    try{
        const dados = await Suco.create(valores)
        res.status(201).json(dados)
    }catch(err){
        res.status(500).json({error: 'Erro ao cadastrar'})
        console.error('Erro ao cadastrar: ', err)
    }
}
const listar = async (req,res)=> {
    try{
        const dados = await Suco.findAll()
        res.status(200).json(dados)
    }catch(err){
        res.status(500).json({error: 'Erro ao listar'})
        console.error('Erro ao listar')
    }
}
const consultar = async (req, res) => {
    const valores = req.body
    
    if(!valores.marca){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    try{
        const dados = await Suco.findOne({where: {marca: valores.marca}})
        if(dados){
            res.status(200).json(dados)
        }else{
            res.status(404).json({message: 'Suco não encontrado.'})
        }
    }catch(err){
        res.status(500).json({error: 'Erro ao consultar'})
        console.error('Erro ao consultar', err) 
    }
}
const atualizar = async (req,res)=> {
    const valores = req.body
    const id = req.params.id

    if(!valores.sabor || !valores.marca || !valores.preco){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    let dados = await Suco.findByPk(id)
    try{
        if(dados){
            await Suco.update(valores, {where: {id:id}})
            dados = await Suco.findByPk(id)
            res.status(200).json({message:'Suco atualizado', dados})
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

    let dados = await Suco.findByPk(id)
    try{
        if(dados){
            await Suco.destroy({where: {id:id}})
            res.status(204).json({message:'Suco apagado'})
        }else{
            res.status(404).json({message: 'Dados não encontrados'})
        }
    }catch(err){
        res.status(500).json({error: 'Erro ao apagar'})
        console.error('Erro ao apagar: ', err)
    }
}

module.exports = { cadastrar, listar, consultar, atualizar, apagar }