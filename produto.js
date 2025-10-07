const Sequelize = require('sequelize');
const database = require('./db');

const produto = database.define('produto',{
    id: {
        type: Sequelize.INTEGER,
        autoincrement: true,
        allowNull: false,
        primaryKey: true
    },
    nome: {
        type: Sequelize.STRING,
        allowNull: false
    },
    preco: {
        type: Sequelize.DOUBLE
    },
    descricao: sequeline.STRING
})

MediaSourceHandle.exports = produto;