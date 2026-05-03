import Peliculas from "../modules/peliculas.js"

async function getPeliculas() {
    const data = await Peliculas.findAll()
    return data
}

async function getPeliculasByID(id) {
    const data = await Peliculas.findByPk(id)
    return data
}

async function postPeliculas(body) {
    const data = await Peliculas.create(body)
    return data
}

async function putPeliculas(id, body) {
    const data = await Peliculas.update(body, {
        where: {
            id
        }
    })
    return data
}

async function deletePeliculas(id) {
    const data = await Peliculas.destroy({
        where: {
            id
        }
    })
    return data
}

export { getPeliculas, getPeliculasByID, postPeliculas, putPeliculas, deletePeliculas }