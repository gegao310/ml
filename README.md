# 中华命理测算应用

一个基于React和TypeScript开发的命理测算应用，结合传统五行八卦理论，为用户提供个性化的命理分析。

## 安装与启动

### 前提条件
- Node.js 16.x 或更高版本
- pnpm 包管理器

### 安装步骤

1. 克隆项目后，安装依赖：
```bash
pnpm install
```

2. 启动开发服务器：
```bash
pnpm dev
```

3. 在浏览器中访问：
```
http://localhost:3000
```

## 常见问题解决

### 访问被拒绝/无法打开页面

1. **检查URL是否正确**
   - 正确的命理测算页面地址：`http://localhost:3000/fortune`
   - 确保没有额外的路径前缀如`/runtime`

2. **确保开发服务器正在运行**
   - 检查终端中是否有Vite服务器运行的输出
   - 如果服务器未运行，执行`pnpm dev`重新启动

3. **检查端口是否被占用**
   - 如果3000端口被占用，可以修改package.json中的启动命令：
   ```json
   "dev:client": "vite --host --port 3001",
   ```
   - 然后使用新端口访问：`http://localhost:3001`

4. **重新安装依赖**
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   pnpm dev
   ```

## 功能说明

- 五行命理分析
- 八卦命盘解读
- 十神格局分析
- 人生运势建议