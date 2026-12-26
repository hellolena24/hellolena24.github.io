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

## 部署
建立 hellolena24.github.io 公開 Repository，將本目錄（不含 node_modules 與 dist）推送至 main。
在 Settings → Pages 選擇 GitHub Actions；.github/workflows/deploy.yml 會建置並發布。
公開前應確認作品詳細資訊及附件使用權；不要將私人履歷資料放在此 Repository。
