import userModel from '../model/dbModel.js'

const getData = async (req, res) => {
    try {
        const data = await userModel.find({})
        res.status(200).send(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).json("Server Error")
    }
}

const createNewUser = async (req, res) => {
    try {
        const { name, id } = req.body
        // get all filenames
        const imageFiles = req.files.map(e => e.filename)
        const newUserData = new userModel({
            name: name,
            id: id,
            image: imageFiles
        })
        if (newUserData) {
            newUserData.save()
            console.log("New Data Created")
        }
        res.status(201).json(newUserData)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

const updateUserById = async (req, res) => {
    try {
        const data = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).send(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).json("Server Error")
    }
}

const deleteUserById = async (req, res) => {
    try {
        const data = await userModel.findByIdAndDelete(req.params.id)
        res.status(200).json(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

const readById = async (req, res) => {
    try {
        const data = await userModel.findByIdAndUpdate(req.params.id)
        res.status(200).json(data)
    }
    catch (err) {
        console.log(err)
        res.status(500).send("Server Error")
    }
}

export { getData, createNewUser, deleteUserById, readById, updateUserById }