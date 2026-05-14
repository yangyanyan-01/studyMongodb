mongodb是什么？？？？
1: 一个基于文件存储的分布式NoSQL数据库系统
    数据都是以文件进行存储
2: 数据结构由键值对(key,value)组成
3: 拥有非常强大的查询能力


mongodb有哪些特性?
1:文档型数据库,较强可扩展性,拥有强大的查询语言,多利中存储
引擎
2:高性能、高可用、水平扩展:支持数据嵌入,子文档查询、支持
副本集与分片
3:多种查询类型支持,且支持数据聚合查询、文本检索、地也址位置
查询


MongoDB的使用场景有哪些?
1:对数据处理性能有较高要求
2:需要借助缓存层来处理数据
3:需要高度的伸缩性


安装MongoDB
1:奇数版本为测试版,偶数为稳定版
2:3.2之后,不再支持32位操作系统
3:目前最新稳定版为5.0(课程中使用)

安装mongodb   mac系统
# 1）安装 Homebrew（如已安装跳过）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 2）添加 MongoDB 官方 tap
brew tap mongodb/brew

# 3）安装（指定版本，如 8.0）
brew install mongodb-community@8.0

# 4）启动服务（开机自启）
brew services start mongodb-community@8.0

# 5）连接
mongosh

show dbs;


常用命令：
brew services stop mongodb-community@8.0   # 停止
brew services restart mongodb-community@8.0  # 重启
brew services list     



MongoDB的基础概念
1:数据存储结构及存储库
2:集合
3:文档



node中怎么链接mongodb


