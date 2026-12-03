import { CoolConfig } from '@cool-midway/core';
import { MidwayConfig } from '@midwayjs/core';
import { entities } from '../entities';
import { TenantSubscriber } from '../modules/base/db/tenant';

/**
 * 本地开发 npm run prod 读取的配置文件
 */
export default {
  // 打开控制台日志输出：midway 默认在非 local/test/unittest 环境下禁用 console 输出，
  // 只写日志文件，导致 docker logs 里看不到报错（错误堆栈仅落在 logs/cool-admin/common-error.log）
  midwayLogger: {
    default: {
      transports: {
        console: {
          level: 'info',
        },
      },
    },
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'mysql',
        host: process.env.MYSQL_HOST,
        port: process.env.MYSQL_PORT,
        username: process.env.MYSQL_USERNAME,
        password: process.env.MYSQL_PASSWORD,
        database: process.env.MYSQL_DATABASE,
        // 自动建表 注意：线上部署的时候不要使用，有可能导致数据丢失
        synchronize: false,
        // 打印日志
        logging: false,
        // 字符集
        charset: 'utf8mb4',
        // 是否开启缓存
        cache: true,
        // 实体路径
        entities: ['**/modules/*/entity'],
        // 订阅者
        subscribers: [TenantSubscriber],
        // MySQL8 默认认证插件 caching_sha2_password:非 TLS 连接的首次完整握手
        // 需要向服务器检索 RSA 公钥,mysql2 默认禁用(防中间人窃密),否则镜像
        // 启动即报 PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED 退出。容器/内网直连场景
        // 放开此限制;若数据库侧已改用 mysql_native_password 或启用 TLS,此项不生效
        allowPublicKeyRetrieval: true,
      },
    },
  },
  cool: {
    // 实体与路径，跟生成代码、前端请求、swagger文档相关 注意：线上不建议开启，以免暴露敏感信息
    eps: false,
    // 是否自动导入模块数据库
    initDB: false,
    // 判断是否初始化的方式
    initJudge: 'db',
    // 是否自动导入模块菜单
    initMenu: false,
    redis: {
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: process.env.REDIS_PORT || 6379,
      db: process.env.REDIS_DB || 1,
      password: process.env.REDIS_PASSWORD || '',
    },
  } as CoolConfig,
} as unknown as MidwayConfig;
