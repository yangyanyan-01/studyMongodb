const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000

// 中间件起作用的位置非常重要
app.use((req, res, next) => {
    console.log(`${req.method}, ${req.url}, ${Date.now()}`)
    // 操作完成后，继续往下进行
    next()
})

app.get('/', (req, res) => {
    // logs(req)
    res.send('/index')
})

app.get('/register', (req, res) => {
    // logs(req)
    res.send('/register')
})

app.get('/login', (req, res) => {
    // logs(req) 
    res.send('/login')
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
