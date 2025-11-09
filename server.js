const express = require('express');
const app = express();
const bcrypt = require('bcrypt');

app.use(express.json()) // Allows to use json in the body of the request

const users = []

app.get('/users', (req, res) => {
    res.json(users)
})

app.post('/users', async (req, res) => {
    try{
        const body = req.body, user = {name: body.name}
        // const salt = await bcrypt.genSalt()
        // console.log(salt)
        // const hashedPassword = await bcrypt.hash(body.password, salt)
        const hashedPassword = await bcrypt.hash(body.password, 10)
        console.log(hashedPassword)
        user.password = hashedPassword
        users.push(user)
        res.status(201).send()
    }catch{
        res.status(500).send()
    }        
})

app.post('/users/login', async (req, res) => {
    // const body = req.body, user = users.find(user => user.name = body.name)
    const body = req.body, user = users.find(user => user.name == body.name)
    if(user == null) return res.status(400).send('Cannot find user')
    try{
        if(await bcrypt.compare(body.password, user.password)){
            res.send('success')
        }else{
            res.send('Not Allowed')
        }
    }catch{
        res.status(500).send()
    }
})


app.listen(3000)