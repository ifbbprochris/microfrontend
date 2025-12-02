#!/bin/bash

# 启动所有微前端应用
echo "=========================================="
echo "启动微前端应用..."
echo "=========================================="

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "错误: 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

# 检查 npm 是否安装
if ! command -v npm &> /dev/null; then
    echo "错误: 未找到 npm，请先安装 npm"
    exit 1
fi

# 存储进程 ID
PIDS=()

# 清理函数
cleanup() {
    echo ""
    echo "=========================================="
    echo "正在停止所有应用..."
    echo "=========================================="
    for PID in "${PIDS[@]}"; do
        if kill -0 "$PID" 2>/dev/null; then
            echo "停止进程 $PID"
            kill "$PID" 2>/dev/null
        fi
    done
    echo "所有应用已停止"
    exit 0
}

# 设置信号处理
trap cleanup INT TERM

# 启动基座应用
echo ""
echo "启动基座应用 (端口 4200)..."
cd root-app || exit 1
if [ ! -d "node_modules" ]; then
    echo "检测到未安装依赖，正在安装..."
    npm install
fi
npm start &
ROOT_PID=$!
PIDS+=($ROOT_PID)
echo "基座应用已启动 (PID: $ROOT_PID)"
cd ..

# 等待基座应用启动
echo "等待基座应用启动..."
sleep 5

# 启动 React 子应用
echo ""
echo "启动 React 子应用 (端口 4201)..."
cd react-app || exit 1
if [ ! -d "node_modules" ]; then
    echo "检测到未安装依赖，正在安装..."
    npm install
fi
npm start &
REACT_PID=$!
PIDS+=($REACT_PID)
echo "React 子应用已启动 (PID: $REACT_PID)"
cd ..

# 等待 React 应用启动
echo "等待 React 应用启动..."
sleep 5

# 启动 Angular 子应用
echo ""
echo "启动 Angular 子应用 (端口 4202)..."
cd angular-app || exit 1
if [ ! -d "node_modules" ]; then
    echo "检测到未安装依赖，正在安装..."
    npm install
fi

# 检查是否需要构建
if [ ! -d "dist/angular-app" ] || [ ! -f "dist/angular-app/angular-app.js" ]; then
    echo "检测到未构建，正在构建 Angular 子应用..."
    npm run build:single-spa:angular-app
    if [ $? -ne 0 ]; then
        echo "错误: Angular 子应用构建失败"
        cleanup
        exit 1
    fi
    echo "Angular 子应用构建完成"
else
    echo "检测到已构建的文件，跳过构建步骤"
fi

# 启动静态文件服务器
echo "启动 Angular 子应用静态文件服务器..."
npm run serve:dist &
ANGULAR_PID=$!
PIDS+=($ANGULAR_PID)
echo "Angular 子应用已启动 (PID: $ANGULAR_PID)"
cd ..

echo ""
echo "=========================================="
echo "所有应用已启动！"
echo "=========================================="
echo ""
echo "访问地址:"
echo "  基座应用:     http://localhost:4200"
echo "  React 应用:   http://localhost:4201"
echo "  Angular 应用: http://localhost:4202"
echo ""
echo "提示: 在浏览器中访问 http://localhost:4200 查看完整的微前端应用"
echo ""
echo "按 Ctrl+C 停止所有应用"
echo "=========================================="

# 等待所有进程
wait
