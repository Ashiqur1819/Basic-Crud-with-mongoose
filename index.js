const express = require("express")
const User = require("./userModel")

const app = express()

app.get("/", (req, res) => {
    res.send("Server is running")
})

app.get("/create", async (req, res) => {
    const createuser = await User.create({
        name: "Ashiqur rahman",
        email: "ashiqur@gmaildfd.com",
        userName: "ashiq181923",
        phoneNumber: 161787107921
    })

    res.send(createuser)
})

app.get("/update", async(req, res) => {
    const updateUser = await User.findOneAndUpdate({userName: "ashiq1819"}, {name: "MD. ASHIQUR RAHMAN"})
    res.send(updateUser)
})

app.get("/read", async(req, res) => {
    const updateUser = await User.find()
    res.send(updateUser)
})


app.get("/delete", async(req, res) => {
    let updateUser = await User.findOneAndDelete({userName: "ashiq181923"})
    res.send(updateUser)
})

app.listen(3000)