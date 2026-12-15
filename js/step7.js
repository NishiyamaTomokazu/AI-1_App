// step7.js (STEP7 AIとじゃんけん): STEP6 で学習した手を使って、AI とじゃんけんで対戦する。
// AI の処理は ai_janken.js (STEP6 と共通)。学習データは STEP6 で保存したものが自動で読み込まれる。
// 右下のブロックプログラムは janken_blockly_config.js (後で変更する予定)。

window.onload = function () {
    init(); // カメラと AI の初期化

    // 閲覧モードで Blockly を配置 (ai_janken.js の workspace に入れて、勝ち負けのときに読む)
    workspace = Blockly.inject('blocklyDiv', {
        readOnly: true, // 編集不可
        renderer: 'zelos', // ほかの STEP と同じ見た目
        move: { scrollbars: true, drag: true, wheel: true },
        sounds: false
    });
    Blockly.serialization.workspaces.load(defaultBlocksJson, workspace);
};

// 親画面(index.html)の STEP8 タブを開く
// (タブを移るとき、ai_janken.js の pagehide で学習データが保存され、カメラが止まる)
window.goToNext = function () {
    if (window.parent && window.parent.showPageById) {
        window.parent.showPageById('tab-step8');
    }
};
