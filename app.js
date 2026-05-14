const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000
// const router = require('./router/router')
// const routerVideo = require('./router/video')


// app.all('/xxx', (req,res,next)=>{
//     res.send('/xxx ')
// })

// 可以使用正则在这里写 相当于写很多个useeeeeers这样也可以
// app.all('/use+rs', (req,res,next)=>{
//     res.send('/xxx ')
// })


// app.get('/user/:id/video/:vid', (req, res, next) => {
//     console.log(req.params)
//     res.send(`${req.method}-----${req.url}`)
// })


// 链式调用、
app.get('/user/:id/video/:vid', (req, res, next) => {
    console.log(req.params)
    res.send(`${req.method}-----${req.url}`)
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
