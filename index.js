const fs = require('fs')
const express = require('express')
const app = express()
const users = require('./MOCK_DATA (1).json')

app.get('/users', (req, res) => {
    return res.json(users)
})

// Middle-Ware
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.route('/api/users/:id')
    .get((req, res) => {
        const id = Number(req.params.id)
        const user = users.find((u) => u.id === id)

        if (!user) {
            return res.status(404).json({ error: 'User not found' })
        }

        return res.json(user)
    })
    .patch((req, res) => {

    })
    .delete((req, res) => {

    })

app.post('/api/users', (req, res) => {
    const body = req.body

    if (!body || Object.keys(body).length === 0) {
        return res.status(400).json({ error: 'Request body is required' })
    }

    const newUser = { ...body, id: users.length + 1 }
    users.push(newUser)

    fs.writeFile('./MOCK_DATA (1).json', JSON.stringify(users, null, 2), (error) => {
        if (error) {
            return res.status(500).json({ error: 'Failed to save user' })
        }
        return res.status(201).json({ status: 'Success', user: newUser })
    })
})

const port = 3000
app.listen(port, () => console.log(`Server started at port ${port}`))