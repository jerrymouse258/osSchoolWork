# osSchoolWork
操作系统课程作业项目，包含后端（Spring Boot + MyBatis Plus + JWT）与前端（Vue 3 + Vite + Element Plus）。

---

## 1. 环境要求

- JDK 17/21
- Maven 3.9+
- Node.js 20+
- MySQL 8.0+

> 当前本地开发已使用 H2 内存数据库进行临时联调。真实 MySQL 连接请参考 `backend/src/main/resources/application.yml.template`。

---

## 2. 数据库初始化

1. 创建数据库：`os_school`
2. 执行建表脚本：`backend/sql/schema.sql`
3. 复制 `backend/src/main/resources/application.yml.template` 到 `backend/src/main/resources/application.yml` 并按需修改数据库账号、密码与 JWT 配置。

> 注意：`backend/src/main/resources/application.yml` 通常为本地开发配置，已经被 `.gitignore` 忽略。不要将本地 dev 密钥或密码提交到仓库。

---

## 3. 启动后端

在项目根目录执行：

```bash
cd backend
mvn spring-boot:run
```

如果你使用 `backend/src/main/resources/application.yml` 的本地 H2 开发配置，默认端口为 `8080`。
如果你切换到真实 MySQL，请使用 `backend/src/main/resources/application.yml.template` 中的配置并确保端口与 `application.yml` 一致。

---

## 4. 启动前端

在项目根目录执行：

```bash
cd frontend
npm install
npm run dev
```

默认访问：`http://localhost:5173`

本地开发时，前端通过 Vite 代理访问后端 `/api`，默认后端地址为 `http://localhost:8080/api`。

请使用 `frontend/.env.example` 复制生成 `frontend/.env`，不要把本地 `.env` 提交到仓库：

```bash
cp frontend/.env.example frontend/.env
```

如需更改后端地址，修改 `frontend/.env` 中的 `VITE_API_BASE_URL`。

