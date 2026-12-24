// Sakin 圖片清單。網頁不能自己讀資料夾，新圖放進「圖片/」後要把檔名加在這裡（檔名要完全一致）。
// 每換一句金句就隨機換一張圖（不會連續兩次同一張）。
//
//   name：員工卡上顯示的風格名稱
//   pixel: true   原圖很小的像素圖，縮小顯示並保持格子不糊
window.SAKIN_IMAGES = {
  show: [
    { src: '圖片/Q版.png', name: 'Q版' },
    { src: '圖片/claude向量.png', name: 'Claude 向量' },
    { src: '圖片/claude像素風.png', name: '像素小圖', pixel: true },
    { src: '圖片/JoJo.png', name: 'JoJo' },
    { src: '圖片/JoJo2.png', name: 'JoJo 2' },
    { src: '圖片/深海生物發光.png', name: '深海生物發光' },
    { src: '圖片/摺紙機甲.png', name: '摺紙機甲' },
    { src: '圖片/古董琺瑯徽章.png', name: '古董琺瑯徽章' },
    { src: '圖片/復古太空探險.png', name: '復古太空探險' },
    { src: '圖片/糖晶玻璃雕塑.png', name: '糖晶玻璃雕塑' },
    { src: '圖片/七龍珠.png', name: '七龍珠' },
    { src: '圖片/七龍珠熱血格鬥.png', name: '七龍珠熱血格鬥' },
    { src: '圖片/冒險.png', name: '神奇寶貝冒險' },
    { src: '圖片/爆走.png', name: '蠟筆小新爆走' },
    { src: '圖片/蠟筆小新.png', name: '蠟筆小新' },
    { src: '圖片/奇想.png', name: '哆啦A夢奇想' },
    { src: '圖片/哆啦a夢.png', name: '哆啦A夢' },
    { src: '圖片/哆啦a夢2.png', name: '哆啦A夢 2' },
    { src: '圖片/推理滑步.png', name: '柯南推理滑步' },
    { src: '圖片/柯南.png', name: '柯南' },
    { src: '圖片/遊戲王.png', name: '遊戲王' },
    { src: '圖片/火影忍者.png', name: '火影忍者' },
    { src: '圖片/航海王.png', name: '航海王' },
    { src: '圖片/鬼滅之刃.png', name: '鬼滅之刃' },
    { src: '圖片/3D.png', name: '3D' },
    { src: '圖片/minecraft.png', name: 'Minecraft' },
    { src: '圖片/動物森友會.png', name: '動物森友會' },
    { src: '圖片/南方四賤客.png', name: '南方四賤客' },
    { src: '圖片/快打旋風.png', name: '快打旋風' },
    { src: '圖片/黏土風.png', name: '黏土風' },
    { src: '圖片/真人臉3D落地.png', name: '真人臉 3D 落地' },
    { src: '圖片/真人臉水彩躍起.png', name: '真人臉水彩躍起' },
    { src: '圖片/真人臉復古舞步.png', name: '真人臉復古舞步' },
    { src: '圖片/真人臉JoJo風.png', name: '真人臉 JoJo 風' },
    { src: '圖片/真人臉3D星躍.png', name: '真人臉 3D 星躍' },
    { src: '圖片/真人臉水墨旋踢.png', name: '真人臉水墨旋踢' },
    { src: '圖片/真人臉普普後仰.png', name: '真人臉普普後仰' },
    { src: '圖片/真人臉新藝術旋舞.png', name: '真人臉新藝術旋舞' },
    { src: '圖片/真人臉全息衝刺.png', name: '真人臉全息衝刺' },
  ],
  avatar: '',   // 瀏覽器分頁的小圖示，例如 '圖片/avatar.png'，可留空
};
