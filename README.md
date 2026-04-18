# Todo App - Personal Task Manager

一個採用 **The Curated Canvas** 設計系統的個人任務管理應用。

## 🎨 設計系統

- **設計風格**: Editorial-style (編輯風格)
- **字體**: Manrope
- **配色**: 溫暖的單色調 + 柔和的粉彩色
- **核心原則**:
  - No-Line Rule (不使用 1px 實線邊框)
  - Tonal Layering (色調分層)
  - Editorial Typography (編輯排版)
  - Glassmorphism (玻璃擬態)

## 🛠️ 技術棧

- **React 18** + **TypeScript 5**
- **Tailwind CSS 3** - 樣式
- **Zustand** - 狀態管理
- **Vite** - 構建工具
- **Vitest** + **Testing Library** - 測試

## 📦 安裝與運行

```bash
# 安裝依賴
npm install

# 開發模式
npm run dev

# 構建生產版本
npm run build

# 預覽生產版本
npm run preview

# 運行測試
npm run test
```

## 🧪 測試

```bash
# 運行所有測試
npm run test

# 帶 UI 的測試
npm run test:ui

# 生成覆蓋率報告
npm run test:coverage
```

## 📁 專案結構

```
src/
├── components/
│   ├── layout/        # 佈局元件
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   ├── MainLayout.tsx
│   │   ├── MobileTopBar.tsx
│   │   └── BottomNav.tsx
│   ├── tasks/         # 任務相關元件
│   │   ├── TaskCard.tsx
│   │   ├── TaskList.tsx
│   │   ├── TaskFilters.tsx
│   │   └── TaskDetailPanel.tsx
│   └── ui/            # 基礎 UI 元件
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Chip.tsx
│       └── Checkbox.tsx
├── stores/            # Zustand Store
│   └── taskStore.ts
├── styles/            # 全局樣式
│   └── globals.css
├── types/             # TypeScript 類型
│   └── task.ts
└── test/              # 測試配置
    └── setup.ts
```

## ✨ 功能特點

- ✅ 任務 CRUD (創建、讀取、更新、刪除)
- ✅ 分類管理 (工作、個人、購物、健康、財務)
- ✅ 優先級標記 (高、中、低)
- ✅ 搜尋與過濾
- ✅ 響應式設計 (桌面 + 移動)
- ✅ localStorage 持久化
- ✅ 進度追蹤 (完成度圓環)
- ✅ 標籤系統
- ✅ 到期日管理

## 🎯 設計亮點

1. **Editorial Card** - 編輯風格卡片，懸停時有環境陰影
2. **Priority Edge Accent** - 左側彩色邊框表示優先級
3. **Glass Panel** - 85% 透明度 + 24px 背景模糊
4. **Progress Ring** - SVG 圓環顯示完成進度
5. **響應式佈局** - 桌面側邊欄 + 移動底部導航

## 📊 測試覆蓋率

- ✅ Store 測試 (5 個測試用例)
- ✅ 元件測試 (6 個測試用例)
- ✅ 總計 11 個測試全部通過

## 🚀 下一步

- [ ] 日曆視圖
- [ ] 個人資料頁面
- [ ] PWA 支持 (Service Worker)
- [ ] 虛擬滾動 (性能優化)
- [ ] 無障礙審計 (WCAG AA)

---

_設計系統版本：The Curated Canvas v1.0_  
_創建日期：2026-04-18_
