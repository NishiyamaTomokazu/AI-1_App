// step7.js (STEP7 AIとじゃんけん): ダミー。中身は後で作る。
// 通信は comm.js (iPad: 音声 / Windows・ChromeOS: HID)。
const comm = window.parent.comm;

const deviceStatusText = document.getElementById('device-status');

function showConnected() {
    deviceStatusText.textContent = `接続中 (${comm.productName})`;
    deviceStatusText.style.color = '#0ff';
}

window.addEventListener('DOMContentLoaded', () => {
    // 他のタブで一度でも接続ボタンを押していれば、ヒントは表示しない
    if (window.parent && window.parent.commHasClickedConnect) {
        const hint = document.getElementById('connect-hint');
        if (hint) hint.style.display = 'none';
    }
    // 既に接続済みなら (他のタブで接続した場合など)、状態表示を更新する
    if (comm && comm.connected) showConnected();
});

// USBが抜かれたときなど
window.addEventListener('comm-status', (e) => {
    if (!e.detail.connected) {
        deviceStatusText.textContent = "未接続";
        deviceStatusText.style.color = "red";
    }
});

document.getElementById('connect-btn').addEventListener('click', async () => {
    const hint = document.getElementById('connect-hint');
    if (hint) hint.style.display = 'none';
    if (window.parent) {
        window.parent.commHasClickedConnect = true;
    }

    const success = await comm.connect();
    if (success) {
        showConnected();
        await comm.sendHello();
    } else if (comm.mode === 'fsk') {
        alert('マイクを使えませんでした。\nマイクの使用を許可してから、もう一度お試しください。');
    } else {
        alert('デバイスの接続に失敗したか、キャンセルされました。');
    }
});

// 受信データ (1バイトずつ)
window.addEventListener('comm-byte', (e) => {
    // TODO: STEP7 の受信処理
    console.log('受信:', e.detail.value);
});

// 親画面(index.html)の STEP8 タブを開く
window.goToNext = function() {
    if (window.parent && window.parent.showPageById) {
        window.parent.showPageById('tab-step8');
    }
};
