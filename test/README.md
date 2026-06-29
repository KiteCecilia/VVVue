# VVVue — 演示 / 测试 Vue 3 项目（中英双语）

## 中���简介

项目基于 Vue 3（使用 Vue CLI 工具链）实现一个简单的单页应用（SPA）示例，包含基础路由、主布局与示例页面组件。适合作为小型演示、学习或在更大项目中作为子目录的起点。

### 主要特性
- Vue 3（Composition API 可用）
- Vue Router（路由驱动页面：Home / Project / Profile / Service）
- 使用 Vue CLI（`vue-cli-service`）管理开发、构建与 lint
- 简单的全局样式与导航栏组件示例

> 注意：仓库内使用的是 Vue CLI 的脚本（`vue-cli-service`），并非 Vite。如果你希望迁移到 Vite，可参考迁移步骤（见“迁移到 Vite”小节）。

### 技术栈
- 语言：JavaScript (ES6+)
- 框架：Vue 3
- 路由：vue-router 4
- 构建/脚手架：@vue/cli-service（Vue CLI 5）
- Lint：ESLint 与 eslint-plugin-vue

关键依赖（来自 test/package.json）
- vue ^3.2.13
- vue-router ^4.5.1
- @vue/cli-service ~5.0.0

### 本地开发 — 快速开始

先确保安装 Node.js（建议 Node 14+）和 npm（或使用 pnpm/yarn 并调整命令）。

1. 克隆仓库并进入 test 子目录（或在仓库根目录直接操作 test 目录）：
   ```bash
   git clone https://github.com/KiteCecilia/VVVue.git
   cd VVVue/test
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 启动开发服务器（热重载）：
   ```bash
   npm run serve
   ```
   默认会在本地启动一个 dev server（通常 http://localhost:8080，Vue CLI 会在控制台输出实际地址）。

4. 代码检查 / 修复：
   ```bash
   npm run lint
   ```

5. 构建生产包：
   ```bash
   npm run build
   ```
   构建结果会输出到 `dist/`（可用于部署）。

6. 本地预览构建结果（可选 — 需全局安装 `serve` 或使用其他静态服务器）：
   ```bash
   npm install -g serve
   serve -s dist
   ```

### 项目结构（test/ 下的主要文件）
```
test/
  public/                 # 静态资源（favicon、静态 html 等）
  src/
    App.vue               # 应用根组件，挂载 NavBar 与 router-view
    main.js               # 创建 Vue 实例并挂载路由
    router/
      index.js            # 路由配置（/, /Project, /Profile, /Service）
    components/
      nav-bar.vue         # 导航栏组件（在 App.vue 中使用）
      HomePage.vue        # 首页组件
      ProjectPage.vue     # 项目页（路由 /Project）
      ProfilePage.vue     # 个人页（路由 /Profile）
      ServicePage.vue     # 服务页（路由 /Service）
  package.json            # 依赖与脚本（serve/build/lint）
  babel.config.js         # Babel 配置
  vue.config.js           # Vue CLI 配置（自定义构建/别名等）
  jsconfig.json           # 编辑器路径别名配置（@ -> src）
```

简要说明：
- main.js：创建应用、挂载 router。
- App.vue：包含全局样式、NavBar 引用和 <router-view />。
- router/index.js：定义 `/`, `/Project`, `/Profile`, `/Service` 四个路由。

### 配置说明
- package.json 中的 scripts（可直接使用）：
  - "serve": "vue-cli-service serve"
  - "build": "vue-cli-service build"
  - "lint": "vue-cli-service lint"
- jsconfig.json：用于 IDE 路径别名（示例中在代码里使用 `@/components/...`）
- vue.config.js：用于自定义构建流程、开发代理等（仓库内已存在该文件，可根据需要调整）

### 开发者提示与最佳实践
- 组件组织：将页面（views）和可复用组件区分开（例如 components/ 与 views/），目前项目把页面放在 components/ 下，建议按项目扩展考虑拆分。
- 路由命名：路由配置中已使用 name 字段（Home/Project/Profile/Service），便于 programmatic navigation。
- 样式组织：当前在 App.vue 中有全局基础样式。随着项目扩大，考虑引入 CSS 预处��器（Sass/Less）或 CSS Modules、Tailwind 等。
- 状态管理：如果应用在未来需要共享状态，建议加入 Pinia（或 Vuex）而非通过事件传递管理复杂状态。

### 部署建议
- 生产构建：
  ```bash
  npm run build
  ```
  将生成的 `dist/` 文件部署到静态托管服务（Netlify、Vercel、GitHub Pages、Nginx 等）。
- 若需在 Nginx 下部署，确保将所有路由回退到 `index.html`（SPA history 模式配置）。

### 常见问题（FAQ）
Q: 启动后看不到页面或路由报 404？
A: 确认开发服务器已启动并使用控制台显示的地址访问。生产部署时，使用 history 模式需服务器配置重写到 index.html。

Q: 项目引用 `@/components/...` 无法解析？
A: 请确保编辑器/IDE 已识别 jsconfig.json，或 vue.config.js 中配置别名。重启 IDE 有时可以让路径智能提示生效。

Q: 我想用 Vite 替换 Vue CLI，怎么做？
A: 这需要迁移构建配置、调整开发/生产脚本并可能更新部分插件。可参考官方迁移指南或创建新 Vite + Vue 3 项目并迁移源代码与依赖。

### 贡献
欢迎贡献改进（例如：把页面拆为 views、增加单元/端到端测试、添加 CI）。常见流程：
1. Fork 仓库并创建分支： `git checkout -b feat/your-feature`
2. 实现并自测（`npm run serve`、`npm run lint`）
3. 提交并打开 Pull Request，描述变更与验证步骤

### 许可与作者
- 作者：KiteCecilia（仓库所有者）
- 许可：请在仓库根目录查阅 LICENSE 文件（如果存在）。若无明确 LICENSE，默认请联系作者确认许可条款。

---

## English — Overview

VVVue is a small demo / test Vue 3 single-page application built with Vue CLI. It provides a minimal example of routing, a top-level layout, and a few sample pages suitable for learning or bootstrapping a frontend subproject.

### Key features
- Vue 3 (Composition API available)
- Vue Router (routes: Home / Project / Profile / Service)
- Built with Vue CLI (`vue-cli-service`) for dev/build/lint
- Simple global styles and a navigation bar component

> Note: This project uses Vue CLI scripts (`vue-cli-service`), not Vite. See the “Migrate to Vite” section if you want a Vite setup.

### Tech stack
- Language: JavaScript (ES6+)
- Framework: Vue 3
- Router: vue-router 4
- Build / CLI: @vue/cli-service (Vue CLI 5)
- Lint: ESLint + eslint-plugin-vue

### Quick start (local development)
Make sure Node.js (recommended 14+) and npm are installed.

1. Clone the repo and enter the test subfolder:
   ```bash
   git clone https://github.com/KiteCecilia/VVVue.git
   cd VVVue/test
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server with hot reload:
   ```bash
   npm run serve
   ```

4. Lint / fix code:
   ```bash
   npm run lint
   ```

5. Build for production:
   ```bash
   npm run build
   ```

6. Preview the built site (optional):
   ```bash
   npm install -g serve
   serve -s dist
   ```

### Project layout (main files under test/)
```
test/
  public/
  src/
    App.vue
    main.js
    router/
      index.js
    components/
      nav-bar.vue
      HomePage.vue
      ProjectPage.vue
      ProfilePage.vue
      ServicePage.vue
  package.json
  babel.config.js
  vue.config.js
  jsconfig.json
```

### Configuration
Scripts in package.json:
- "serve" — start dev server
- "build" — build production files
- "lint" — run ESLint

jsconfig.json configures the `@` alias for IDE support. vue.config.js can be used to adjust build, dev server proxy, etc.

### Developer tips
- Separate reusable components and page views into `components/` and `views/` as the project grows.
- Consider Pinia for state management when multiple components need shared state.
- For styling, consider moving global CSS into dedicated files and adopting a preprocessor or utility framework if needed.

### Deployment
- Build with `npm run build` and host `dist/` on any static host (Netlify, Vercel, GitHub Pages, Nginx).
- For history-mode routing, configure the server to always return `index.html`.

### Contributing
Fork, create a feature branch, verify locally, and open a Pull Request describing changes and how to test.
