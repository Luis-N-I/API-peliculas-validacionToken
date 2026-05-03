import db from "./db.js";
import { DataTypes } from "sequelize";

const Peliculas = db.define('peliculas', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING
    },
    descripcion: {
        type: DataTypes.STRING
    },
    fecha: {
        type: DataTypes.STRING
    }
})

export default Peliculas