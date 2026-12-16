// step7.js (STEP7 AIとじゃんけん): STEP6 で学習した手を使って、AI とじゃんけんで対戦する。
// AI の処理は ai_janken.js (STEP6 と共通)。学習データは STEP6 で保存したものが自動で読み込まれる。
// 右下のブロックプログラムは janken_blockly_config.js (後で変更する予定)。

window.onload = function () {
    init(); // カメラと AI の初期化

    // Blockly を配置 (ai_janken.js の workspace に入れて、勝ち負けのときに読む)
    workspace = Blockly.inject('blocklyDiv', {
        renderer: 'zelos', // ほかの STEP と同じ見た目
        move: { scrollbars: true, drag: true, wheel: true },
        sounds: false
    });
    Blockly.serialization.workspaces.load(defaultBlocksJson, workspace);

    // ブロックは動かしたり消したりできないようにして、LED の色と秒数だけ変更できるようにする
    // (タブを移動すると、元のプログラムに戻る。STEP4 と同じ)
    workspace.getAllBlocks(false).forEach((block) => {
        block.setMovable(false);
        block.setDeletable(false);
        block.setEditable(block.type === 'cmd_led');
        block.contextMenu = false; // 右クリック・長押しのメニュー (複製など) を出さない
    });
    // 何もないところの右クリック・長押しのメニュー (整理・削除など) も出さない
    workspace.configureContextMenu = (options) => { options.length = 0; };
};

// 親画面(index.html)の STEP8 タブを開く
// (タブを移るとき、ai_janken.js の pagehide で学習データが保存され、カメラが止まる)
window.goToNext = function () {
    if (window.parent && window.parent.showPageById) {
        window.parent.showPageById('tab-step8');
    }
};
