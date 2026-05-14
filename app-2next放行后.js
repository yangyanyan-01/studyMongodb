const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000

app.get('/user', (req, res, next) => {
    console.log(`${req.method}, ${req.url}, ${Date.now()}`)
    res.send('/index')
    next()
    // next()  放行后，依旧可以执行第二个函数 并且可以拿到第一个函数中的req，res
}, function (req, res) {
    console.log("66666")
    console.log(`${req.method}, ${req.url}, ${Date.now()}`)
})

// ✅ 定义错误处理中间件
function errorHandler(err, req, res, next) {
    console.error(err.stack)
    res.status(500).send('Something went wrong!')
}

app.use(errorHandler)  // ✅ 去掉括号，不要立即执行

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)  // ✅ 修复拼写
})
