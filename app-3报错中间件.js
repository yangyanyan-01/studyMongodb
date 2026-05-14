const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000
const router = require('./router/router')
const routerVideo = require('./router/video')

// 默认状态
// app.use(router)

// 接口请求前加一个/user 文件后面区分
app.use('/user', router)
app.use('/video', routerVideo)

// 报错处理中间件
app.use((req, res, next) => {
    res.status(404).send('404 NOT  ')
})


// 报错处理后还是会有html代码返回再次处理, 如果有四个参数默认是错误处理
app.use((error, req, res, next) => {
    res.status(500).send('service error')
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
