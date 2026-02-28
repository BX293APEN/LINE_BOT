// メッセージの種類を分類する関数
function classify_message(message) {
  let replyData = json_load("1rSPofhgM_fk6a9H-EPMgLA-9eEEVibcy", "replyword.json");
  //逆接削除
  for (let i = 0; i < replyData["keyWords"]["nevertheless"].length; i++){
    if(message.includes(replyData["keyWords"]["nevertheless"][i])){
      message = message.split(replyData["keyWords"]["nevertheless"][i]).pop();
    }
  }
  if (message == ""){
    return "callme";
  }
  for (let i = 0; i < replyData["keyWords"]["askName"].length; i++){
    if(message.includes(replyData["keyWords"]["askName"][i])){
      for (let f = 0; f < replyData["keyWords"]["firstPerson"].length; f++){
        if(message.includes(replyData["keyWords"]["firstPerson"][f])){
          return "callyou";
        }
      }
      return "私は、ユウって名前だよ！\nよろしくね！！";
    }
  }
  for (let i = 0; i < replyData["keyWords"]["nevertheless"].length; i++){
    if(message.includes(replyData["keyWords"]["nevertheless"][i])){
      message = message.split(replyData["keyWords"]["nevertheless"][i]).pop();
    }
  }

  let emotion = csv_load("1rSPofhgM_fk6a9H-EPMgLA-9eEEVibcy", "emotion.csv");
  for(let i = 0; i < emotion.length; i++){
    if(message.includes(emotion[i][0])){
      return emotion[i][1];
    }
  }

  for (let i = 0; i < replyData["keyWords"]["callYuu"].length; i++){
    if(message.includes(replyData["keyWords"]["callYuu"][i])){
      return "callme";
    }
  }
  for (let i = 0; i < replyData["keyWords"]["ansChar"].length; i++){
    if(message.includes(replyData["keyWords"]["ansChar"][i])){
      return "imp";
    }
  }
  for (let i = 0; i < replyData["keyWords"]["question"].length; i++){
    if(message.includes(replyData["keyWords"]["question"][i])){
      return "callpen";
    }
  }

  return "notfound";
}
