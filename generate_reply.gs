// 返信するメッセージを作成する関数
function generate_message(message) {
  let replyMean = classify_message(message);
  let replyData = json_load("1rSPofhgM_fk6a9H-EPMgLA-9eEEVibcy", "replyword.json");

  if (replyMean == "notfound"){
    return "私、Botだから分かんないや";
  }
  else if (replyMean == "callme"){
    return "何？";
  }
  else if (replyMean == "callpen"){
    return "私、Botだから分かんないや\n管理者のPENに聞いて";
  }
  else if ((replyMean == "usecmd")||
           (replyMean == "lock")||
           (replyMean == "chgun")||
           (replyMean == "fav")||
           (replyMean == "callyou")||
           (replyMean == "help")||
           (replyMean == "events")){
    return "その機能は未実装です";
  }

  else if((replyMean == "happy")|| 
          (replyMean == "compli")|| 
          (replyMean == "surp")|| 
          (replyMean == "sad")|| 
          (replyMean == "simoneta")|| 
          (replyMean == "hukai")|| 
          (replyMean == "adv")|| 
          (replyMean == "ohayo")){
    let rand = Math.random()
    ansIndex = rand = Math.floor(rand*replyData[replyMean].length) // 床関数
    return replyData[replyMean][ansIndex]
  }

  else if (replyMean == "health"){
    return "元気だよ！ありがと(*´ω｀*)〜♪";
  }

  else if(replyMean == "weather"){
    return get_weather_data(message)
  }

  else if((replyMean == "prof")||(replyMean == "profen")){
    return replyData[replyMean]
  }

  else if (replyMean == "おやすみ"){
    return "おやすみzzz..."
  }

  else if (replyMean == "おかえり"){
    return "ただいま"
  }
  else if (replyMean == "ただいま"){
    return "おかえり"
  }
  else if (replyMean == "ありがと"){
    return "どういたしまして(*´ω｀*)〜♪"
  }
  else if ((replyMean == "どうした") || (replyMean == "どした") ){
    return "反応しただけだよ"
  }

  else if ((replyMean == "imp") ){
    return "ありがと(*´ω｀*)〜♪"
  }

  else{
      return replyMean;
  }
}