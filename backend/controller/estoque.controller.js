const Estoque = require('../model/Estoque')
const Suco = require('../model/Suco')

const cadastrar = async (req,res)=> {
    const valores = req.body

    if(!valores.idCliente || !valores.idSuco || !valores.movimentacao || !valores.data || !valores.tipo){
        return res.status(400).json({message: 'Todos os campos são obrigatórios'})
    }
    try{
        const suco = await Suco.findByPk(valores.idSuco)
        if(!suco){
            return res.status(404).json({message: 'Suco não encontrado'})
        }

        let novaQuantidade = suco.quantidade

        if(valores.tipo === 'ENTRADA'){
            novaQuantidade += valores.movimentacao
        }else if(valores.tipo === 'SAIDA'){
            if(suco.quantidade < valores.movimentacao){
                return res.status(400).json({message: 'Estoque Insuficiente'})
            }
            if(suco.quantidade === 0){
                return res.status(400).json({message: 'Estoque Zerado'})
            }
            novaQuantidade -= valores.movimentacao
        }else{
            return res.status(400).json({message: 'Inválido'})
        }

        await suco.update({quantidade: novaQuantidade})

        const dados = await Estoque.create({
            idCliente: valores.idCliente,
            idSuco: valores.idSuco,
            tipo: valores.tipo,
            data: valores.data,
            movimentacao: valores.movimentacao
        })
        res.status(201).json({message: 'Estoque Atualizado', novaQuantidade, dados})
    }catch(err){
        res.status(500).json({error: 'Erro ao cadastrar'})
        console.error('Erro ao cadastrar')
    }
}

module.exports = { cadastrar }