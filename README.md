# hellolena24.github.io
Lena Chiang - Business × Product × Design Portfolio

# Lena Chiang Portfolio

Vue 3、Vite 與 Vue Router 個人作品集。此公開網站原始碼不包含手機、Email、私人履歷及內部附件。

## 啟動
`npm ci`，再執行 `npm run dev`；正式建置使用 `npm run build`。

## 課堂技術說明
- src/components：NavBar、ProfileCard、SkillCard、ProjectCard、ProjectDetail。
- src/views：各路由的上層頁面。src/router.js 定義首頁、技能、作品、動態作品詳細頁與擴充頁面。
- src/data/content.js：技能及專案資料，新增專案只需補一個有唯一 ID 的物件。
- ProjectCard 以 defineProps 接收資料，透過 defineEmits 發送 view-detail 與 toggle-favorite。ProjectsView 接收作品 ID，透過 router.push 跳轉。ProjectDetailView 透過 useRoute 與 route.params.id 查找作品，再以 props 交給 ProjectDetail。卡片不直接跳轉路由。
- v-for 使用各技能或作品唯一 key；favorites.js 以 ref 管理收藏，watch 保存至 LocalStorage。
- Hash History 避免 GitHub Pages 重新整理非首頁路由時 404。
- 作品圖為原創文字概覽示意，並非實際介面截圖；Demo 與履歷下載待確認後補上。

## 專案與發布
- portfolio/ 為完整 Vue 原始碼；先進入此目錄，再執行 npm ci、npm run dev。
- 根目錄 index.html 及 assets/ 是正式建置產物，供 GitHub Pages 直接發布。
- GitHub Actions 工作流程可從 portfolio/ 建置 dist。若採 main branch / root 發布，重新建置後將 dist/ 內容同步至根目錄並提交，保持 .nojekyll。
- 不要公開私人履歷及前公司內部附件。
