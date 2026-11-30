// Bu dosyayı "config.js" adıyla kopyala ve kendi değerlerini yaz.
// config.js .gitignore'da olduğu için şifren repo'ya gitmez.
window.ALTYAZI_CONFIG = {
  obsPassword: "BURAYA_OBS_WEBSOCKET_SIFRESI",   // OBS > Araçlar > WebSocket Sunucu Ayarları
  sourceName: "Oyun",                            // oyunun geldiği OBS kaynağının adı

  // İsteğe bağlı: oyununa göre altyazı bandı (görüntüye oranla, 0-1)
  // crop: { x: 0.15, y: 0.79, w: 0.70, h: 0.145 },
  // textColor: "white",   // "white" | "yellow" | "auto"
  // debug: true,          // ayar yaparken tanı panelini aç
};
