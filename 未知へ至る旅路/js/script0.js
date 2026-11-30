// BGMのaudio要素を取得
const bgm = document.getElementById("bgm");

// Enterキーが押されたときのイベントリスナー
document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        // BGMを再生
        bgm.play();
    }
    bgm.volume = 0.5; // 音量を50%に設定
});