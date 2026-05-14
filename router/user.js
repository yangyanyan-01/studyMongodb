const express = require('express')
const router = express.Router()
const userController = require('../controller/userController')


router.get('/', userController.list())
    .delete('/users', userController.delete())
    .get('/users', (req, res, next) => {
        console.log('req.method', req.method)
        res.send('/users')

    })

module.exports = router