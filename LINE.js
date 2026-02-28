// LINE developersのメッセージ送受信設定に記載のアクセストークン
const LINE_CHANNEL_TOKEN = PropertiesService.getScriptProperties().getProperty("LINE_CHANNEL_TOKEN");
const LINE_API_URL = 'https://api.line.me/v2/bot/message/reply';

// LINEチャンネルにメッセージを返す関数
function reply_to_line(replyToken, text) {
  const option = {
    'headers': {
      'Content-Type': 'application/json; charset=UTF-8',
      'Authorization': 'Bearer ' + LINE_CHANNEL_TOKEN,
    },
    'method': 'post',
    'payload': JSON.stringify({
      'replyToken': replyToken,
      'messages': [{
        'type': 'text',
        'text': text,
      }],
    }),
  }

  UrlFetchApp.fetch(LINE_API_URL, option);
}

// Webhookでメッセージが送信されたときに呼び出される関数
function doPost(e) {
  // LINEからのWebhookで受信した情報を取得
  const eventData = JSON.parse(e.postData.contents).events[0];
  //const eventData = JSON.parse(e.postData.getDataAsString()).events[0];

  // LINE Developers コンソール上からWebhookの検証を行う際に成功（200）させるための処理
  // ※検証時はリプライトークンが取得できないため
  if (typeof eventData.replyToken === 'undefined') {
    return;
  }

  // 返信メッセージを作成
  const replyText = generate_message(eventData.message.text)

  // LINEにメッセージを送信
  reply_to_line(eventData.replyToken, replyText)
}