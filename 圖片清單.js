// 新奇圖片清單。網頁不能自己讀資料夾，新圖放進「圖片/」後要把檔名加在這裡。
// 每換一句金句就隨機換一張圖（不會連續兩次同一張）。
//
//   name：員工卡上顯示的風格名稱
//   pixel: true   原圖很小的像素圖，縮小顯示並保持格子不糊
window.XINQI_IMAGES = {
  show: [
    { src: '圖片/Q版.png', name: 'Q版' },
    { src: '圖片/Q版喝咖啡.png', name: 'Q版喝咖啡' },
    { src: '圖片/jojo.png', name: 'JoJo' },
    { src: '圖片/jojo2.png', name: 'JoJo 2' },
    { src: '圖片/七龍珠.png', name: '七龍珠' },
    { src: '圖片/中國3D動畫.png', name: '中國3D動畫' },
    { src: '圖片/像素風.png', name: '像素風' },
    { src: '圖片/全息投影.png', name: '全息投影' },
    { src: '圖片/復古卡通.png', name: '復古卡通' },
    { src: '圖片/新世紀福音戰士.png', name: '新世紀福音戰士' },
    { src: '圖片/柯南.png', name: '柯南' },
    { src: '圖片/極簡線條.png', name: '極簡線條' },
    { src: '圖片/水墨.png', name: '水墨' },
    { src: '圖片/浮世繪.png', name: '浮世繪' },
    { src: '圖片/神奇寶貝.png', name: '神奇寶貝' },
    { src: '圖片/米老鼠.png', name: '米老鼠' },
    { src: '圖片/羊毛氈.png', name: '羊毛氈' },
    { src: '圖片/美少女戰士.png', name: '美少女戰士' },
    { src: '圖片/遊戲王.png', name: '遊戲王' },
    { src: '圖片/體素方塊.png', name: '體素方塊' },
    { src: '圖片/黏土人.png', name: '黏土人' },
    { src: '圖片/claude向量.png', name: '向量' },
    { src: '圖片/claude像素小圖.png', name: '像素小圖', pixel: true },
  ],
  avatar: '',   // 瀏覽器分頁的小圖示，例如 '圖片/avatar.png'，可留空
};
