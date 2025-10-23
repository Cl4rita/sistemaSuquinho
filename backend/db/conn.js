const { Sequelize } = require('sequelize')
const sequelize = new Sequelize('db_simul', 'root', '26012008', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})
sequelize.authenticate()
.then(()=> {
    console.log('Conectado com o BD')
})
.catch((err)=> {
    console.error('Erro ao conectar com o BD', err)
})

module.exports = sequelize