// step6.js (STEP6 じゃんけん学習): カメラに手を映して、AI にグー・チョキ・パーを学習させる。
// AI の処理は ai_janken.js (STEP7 と共通)。学習データは STEP7 へ移るときに自動で保存される。

// ページ固有の処理 (AI の起動のみ)
window.onload = function () {
    init();
};

// 親画面(index.html)の STEP7 タブを開く
// (タブを移るとき、ai_janken.js の pagehide で学習データが保存され、カメラが止まる)
window.goToNext = function () {
    if (window.parent && window.parent.showPageById) {
        window.parent.showPageById('tab-step7');
    }
};
