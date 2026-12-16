// janken_blockly_config.js (STEP7 AIとじゃんけん 用のブロック)
// 元のじゃんけんアプリの blockly_config.js。STEP2〜5 用の blockly_config.js とブロック名 (cmd_start・cmd_led など) が
// 重なるので、ファイルを分けて STEP7 だけで読み込む。ブロックプログラムは後で変更する予定。

// ブロックの定義
const customBlocks = [
    {
        "type": "cmd_start",
        "message0": "プログラムスタート",
        "nextStatement": null,
        "colour": "#ffbf00",
        "tooltip": "マイコン側で待機処理を行います"
    },
    {
        "type": "cmd_if_else",
        "message0": "もし ～なら %1",
        "args0": [{"type": "input_value", "name": "if_jeken", "check": "Boolean"}],
        "message1": "YES %1",
        "args1": [{"type": "input_statement", "name": "yes"}],
        "message2": "NO %1",
        "args2": [{"type": "input_statement", "name": "no"}],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#ffab19",
        "tooltip": "分岐処理を行います"
    },
    {
        "type": "if_block_win",
        "message0": "じゃんけんに勝ったなら",
        "output": "Boolean", // 条件ブロック: STEP4 と同じ六角形になる
        "colour": "#59c059"
    },
    {
        "type": "if_block_lose",
        "message0": "じゃんけんに負けたなら",
        "output": "Boolean", // 条件ブロック: STEP4 と同じ六角形になる
        "colour": "#59c059"
    },
    {
        "type": "cmd_speak_win",
        "message0": " %1 としゃべる",
        "args0": [{"type": "field_input", "name": "TEXT", "text": "あなたのかち"}],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 160
    },
    {
        "type": "cmd_speak_lose",
        "message0": " %1 としゃべる",
        "args0": [{"type": "field_input", "name": "TEXT", "text": "あなたのまけ"}],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 160
    },
    {
        "type": "cmd_janken",
        "message0": "じゃんけんをする",
        "previousStatement": null,
        "nextStatement": null,
        "colour": 180
    },
        {
        "type": "cmd_led",
        "message0": "%1 色のLEDを %2 秒点灯する",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "COLOR",
                "options": [
                    ["赤", "red"],
                    ["緑", "green"],
                    ["青", "blue"],
                    ["黄色", "yellow"],
                    ["紫", "purple"],
                    ["水色", "cyan"],
                    ["白", "white"]
                ]
            },
            {
                "type": "field_number",
                "name": "TIME",
                "value": 1,
                "min": 1,
                "max": 63,
                "precision": 1
            }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": 230
    },

];

// ブロックの登録
Blockly.defineBlocksWithJsonArray(customBlocks);

// 最初から配置しておくブロック (STEP7 で表示するプログラム)
//   プログラムスタート
//   もし じゃんけんに勝ったなら
//     YES: 青 色のLEDを 1 秒点灯する
//     NO : 赤 色のLEDを 1 秒点灯する
const defaultBlocksJson = {
    "blocks": {
        "blocks": [
            {
                "type": "cmd_start",
                "x": 20, "y": 20,
                "next": {
                    "block": {
                        "type": "cmd_if_else",
                        "inputs": {
                            "if_jeken": { "block": { "type": "if_block_win" } },
                            "yes": { "block": { "type": "cmd_led", "fields": { "COLOR": "blue", "TIME": 1 } } },
                            "no": { "block": { "type": "cmd_led", "fields": { "COLOR": "red", "TIME": 1 } } }
                        }
                    }
                }
            }
        ]
    }
};


// ----------------------------------------------------
// blockly_config.js の一番下に追加
// ステップ4用の初期ブロック配置（LEDブロックが繋がった状態）
// ----------------------------------------------------
const defaultBlocksJsonStep4 = {
    "blocks": {
        "blocks": [
            {
                "type": "cmd_start",
                "x": 40, "y": 40,
                "next": {
                    "block": {
                        "type": "cmd_if_else",
                        "inputs": {
                            "if_jeken": { "block": { "type": "if_block_win" } },
                            "yes": { 
                                "block": { 
                                    "type": "cmd_speak_win",
                                    "next": {
                                        "block": {
                                            "type": "cmd_led",
                                            "fields": { "COLOR": "blue", "TIME": 1 }
                                        }
                                    }
                                } 
                            },
                            "no": { 
                                "block": { 
                                    "type": "cmd_speak_lose",
                                    "next": {
                                        "block": {
                                            "type": "cmd_led",
                                            "fields": { "COLOR": "red", "TIME": 1 }
                                        }
                                    }
                                } 
                            }
                        }
                    }
                }
            }
        ]
    }
};