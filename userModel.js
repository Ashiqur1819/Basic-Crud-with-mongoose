const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/demoDatabase")

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    userName: String,
    phoneNumber: Number
})


module.exports = mongoose.model("User", userSchema)

