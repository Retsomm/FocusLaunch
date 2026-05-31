# Pomodoro Garden

一款結合互動像素風遊戲的番茄鐘，以 **Phaser 4**、**React 19** 與 **Electron** 打造。

專注工作，種出你的花園——或者直衝太空。

## 功能特色

- **番茄鐘計時器**：可自訂工作與休息時長
- **花園場景**：每完成一個番茄鐘，植物就會成長
- **太空場景**：累積進度後解鎖，火箭升空與太空事件隨之觸發
- **金幣系統**：完成番茄鐘獲得金幣，可在商店消費
- **Electron 桌面應用**：支援 macOS、Windows、Linux 原生執行
- **Zustand 狀態管理**：React 與 Phaser 共用計時器與金幣狀態

## 技術棧

| 層級 | 技術 |
|---|---|
| 遊戲引擎 | Phaser 4 |
| UI 框架 | React 19 + TypeScript |
| 樣式 | Tailwind CSS 4 |
| 狀態管理 | Zustand 5 |
| 桌面殼層 | Electron 42 |
| 打包工具 | Vite 8 |

## 開始使用

### 環境需求

- Node.js 18+
- Yarn

### 安裝依賴

```bash
yarn install
```

### 在瀏覽器執行（開發模式）

```bash
yarn dev
```

開啟 `http://localhost:5173`。

### 以 Electron 執行（開發模式）

```bash
yarn electron:dev
```

同時啟動 Vite 開發伺服器與 Electron。

### 打包桌面應用程式

```bash
yarn electron:build
```

輸出安裝檔至 `dist/` 資料夾（macOS 為 DMG、Windows 為 NSIS、Linux 為 AppImage）。

## 專案結構

```
src/
├── game/
│   ├── scenes/         # Phaser 場景（Boot、Garden、Space、UI）
│   ├── objects/        # 遊戲物件（Plant、Rocket、SpaceEventManager）
│   └── PhaserGame.tsx  # 掛載 Phaser Canvas 的 React 包裝元件
├── components/         # React UI 元件（計時器、時鐘、商店、控制列）
├── stores/             # Zustand 狀態（timerStore）
├── hooks/              # 自訂 React Hooks
└── main.tsx            # 應用程式進入點
electron/               # Electron 主行程
```

## 場景說明

| 場景 | 說明 |
|---|---|
| `BootScene` | 資源預載 |
| `GardenScene` | 主花園，每次完成番茄鐘植物會成長 |
| `SpaceScene` | 太空環境，由進度解鎖 |
| `UIScene` | 疊加在遊戲場景上方的 HUD |
