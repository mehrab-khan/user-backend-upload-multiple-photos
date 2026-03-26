import express from 'express'
import { upload } from '../middleware/upload.js'
import { getData, updateUserById, deleteUserById, readById, createNewUser } from '../controllers/controllers.js'
const route = express.Router()

route.get('/', getData)

route.post('/create',upload.array('images', 5) , createNewUser)

route.delete('/delete/:id', deleteUserById)

route.put('/update/:id', updateUserById)

route.get('/read/:id', readById)

export default route