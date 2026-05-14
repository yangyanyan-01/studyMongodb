const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);
const dbName = 'mytest';

const clientFun = async (c) => {
    await client.connect();
    console.log('Connected successfully to server');
    const db = client.db(dbName);
    return db.collection(c);
}

async function main() {
    const cc = await clientFun('cc')

    // 🔧 修复：直接 await 找结果，不要先拿游标再转数组
    // const results = await cc.find().toArray(); // 当是多条数据就是要使用游标转一下，一条数据不需要游标.toArray()
    // const results = await cc.find().toArray();
    // const results = await cc.insertOne({"userName": "yy", "age": 18})
    // const results = await cc.insertMany([{"userName": "lisi", "age": 14},{"userName": "monia", "age": 9}])
    // const results = await cc.updateOne({ age: { $gt: 13 }}, { $set: {age: 60} })
    // const results = await cc.updateMany({ age: { $gt: 13 }}, { $set: {userName: '莫尼卡'} })
    // const results = await cc.deleteOne({ age: { $gt: 50 } })
    const results = await cc.deleteMany({ age: { $lt: 8 } })

    console.log(results);
    return 'done.';
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());
