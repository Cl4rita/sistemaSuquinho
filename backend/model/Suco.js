const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Suco = db.define('suco', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    sabor: {
        type: DataTypes.ENUM('ABACAXI', 'BANANA', 'CRANBERRY', 'FRAMBOESA', 'LARANJA', 'MORANGO'),
        allowNull: false
    },
    preco: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    marca: {
        type: DataTypes.STRING(100),
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'sucos'
})

module.exports = Suco