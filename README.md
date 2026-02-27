# DailyFit Habits (運動習慣助手)

使用 Next.js App Router + MongoDB Atlas 的極簡運動習慣助手。

## 功能對應

- **智慧影片存入**：網頁重新取得焦點時嘗試讀取剪貼簿，若是 YouTube 連結即打開 Smart Add。 
- **影片資訊解析**：自動解析 `videoId`，並可選擇 `Power` / `Stretch` 分類。 
- **資料持久化**：使用 Next.js Server Actions 寫入 MongoDB Atlas。 
- **每日輪替邏輯**：奇數日優先選 `Power`，偶數日優先選 `Stretch`。 
- **一鍵播放**：以 YouTube iframe 內嵌播放。 
- **打卡紀錄**：點擊完成運動後更新 `lastPlayedDate`。 

## 快速開始

```bash
npm install
cp .env.example .env.local
npm run dev
```

瀏覽 `http://localhost:3000`。

## MongoDB Collection Schema

```ts
{
  _id: ObjectId,
  url: string,
  videoId: string,
  category: 'Power' | 'Stretch',
  title?: string,
  createdAt: Date,
  lastPlayedDate?: Date
}
```

## 延伸（PWA / 推播）

目前頁面已有提醒區塊，可繼續擴充：

1. 前端註冊 Service Worker。
2. 訂閱 Push API，將 endpoint 寫回 MongoDB。
3. 透過 Cron / App Services Trigger 每日 19:00 發送推播。
4. 使用 Atlas Trigger 檢查連續 3 天未打卡並寄送提醒郵件。
