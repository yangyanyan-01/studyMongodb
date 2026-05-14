const express = require('express')
const app = express()
const core = require('core')
// 日志记录
const morgan = require('morgan')
// 引入路由
const router = require('./router/index')
const PORT = process.env.PORT || 3000




app
.use(express.json())
.use(express.urlencoded())
.use(core())
.use(morgan())
// 这个v1表示版本
.use('/api/v1', router)




// ✅ 定义错误处理中间件
function errorHandler(err, req, res, next) {
    console.error(err.stack)
    res.status(500).send('Something went wrong!')
}

app.use(errorHandler)  // ✅ 去掉括号，不要立即执行

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)  // ✅ 修复拼写
})
