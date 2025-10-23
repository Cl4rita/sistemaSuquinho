const Cliente = require('./Cliente')
const Suco = require('./Suco')
const Estoque = require('./Estoque')

Cliente.hasMany(Estoque, {
    foreignKey: 'idCliente',
    as: 'estCli',
    onDelete: 'CASCADE'
})
Estoque.belongsTo(Cliente, {
    foreignKey: 'idCliente',
    as: 'cliEst',
    allowNull: false
})
Suco.hasMany(Estoque, {
    foreignKey: 'idSuco',
    as: 'estSuco',
    onDelete: 'CASCADE'
})
Estoque.belongsTo(Suco, {
    foreignKey: 'idSuco',
    as: 'sucoEst',
    allowNull: false
})

module.exports = { Cliente, Suco, Estoque}