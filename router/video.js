const express = require('express')
const router = express.Router()

router.get('/list', (req, res, next) => {
    console.log('req.method', req.method)
    // JSON.parse(')')
    res.send('/list')
})

router.get('/users', (req, res, next) => {
    console.log('req.method', req.method)
    res.send('/users')

})


module.exports = router