const { Cliente, Suco, Estoque} = require('./model/rel')
const conn = require('./db/conn')

async function syncDataBase() {
    try{
        await conn.sync({force: true})
        console.log('O BD foi sincronizado')
    }catch(err){
        console.error('Erro ao sincronizar', err)
    }finally{
        await conn.close()
        console.log('BD fechando')
    }
}
syncDataBase()