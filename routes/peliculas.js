import express from 'express'
import { deletePeliculas, getPeliculas, getPeliculasByID, postPeliculas, putPeliculas } from '../services/peliculas.js'

const router = express.Router()

router.get('/', async (req, res) => {
    const data = await getPeliculas()
    res.send(data)
})

router.get('/:id', async (req, res) => {
    const { id } = req.params
    const data = await getPeliculasByID(id)

    if (data) {
        res.send(data)
    } else {
        res.status(404).send('no encontrado')
    }
})

router.post('/', async (req, res) => {
    const body = req.body
    const data = await postPeliculas(body)
    res.send(data)
})

router.put('/:id', async (req, res) => {
    const { id } = req.params
    const body = req.body

    const data = await putPeliculas(id, body)
    res.send(data)

})

router.delete('/:id', async (req, res) => {
    const { id } = req.params

    const data = await deletePeliculas(id)

    res.send(data)
})

export default router