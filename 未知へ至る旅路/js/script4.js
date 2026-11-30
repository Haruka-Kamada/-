window.addEventListener("DOMContentLoaded", function() {
    const bun2Elements = document.querySelectorAll(".bun2");

   
    bun2Elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = 1; 
            element.style.transform = "translateX(-50%) translateY(0)";  
        }, index * 2200); 
    });
  
    // スペースキーが押されたら index2.html へ遷移
    document.addEventListener("keydown", function(event) {
        if (event.key === " ") {  // スペースキーが押されたとき
            console.log("スペースキーが押されました");  // コンソールに表示
            window.location.href = "index3.html";  // index2.htmlに遷移
        }
    });
  
    document.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            // BGMを再生
            bgm.play();
        }
        bgm.volume = 0.5; // 音量を50%に設定
    });

});
