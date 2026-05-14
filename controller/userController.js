exports.list = async (req, res, next) => {
    console.log('req.method', req.method)
    res.send('/index')
}


// 封装后进行导出
exports.delete = async  (req, res, next) => {
    console.log('req.method', req.method)
    res.send('/index')
}