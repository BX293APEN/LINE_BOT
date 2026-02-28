const weatherURL = "https://weather.tsukumijima.net/api/forecast/city/"

function get_area_id(area){
  let areaIDData = json_load("1rSPofhgM_fk6a9H-EPMgLA-9eEEVibcy", "areaid.json");
  if (areaIDData[area] == undefined) return areaIDData["東京"];
  return areaIDData[area];
}

function get_weather_data(message){
  let dateNumber = 0;
  let prefecture = "";
  if(message.includes("明日")){
    dateNumber = 1;
  }
  else if(message.includes("明後日")){
    dateNumber = 2;
  }
  if (message.includes("都")) prefecture = message.split("都")[0];
  else if (message.includes("道")) prefecture = message.split("道")[0];
  else if (message.includes("府")) prefecture = message.split("府")[0];
  else if(message.includes("県")) prefecture = message.split("県")[0];
  else prefecture = "東京";

  if (prefecture.includes("神奈川")  || prefecture.includes("和歌山")  || prefecture.includes("鹿児島") ) prefecture = prefecture.substring(prefecture.length - 3);
  else prefecture = prefecture.substring(prefecture.length - 2);

  let cityID = get_area_id(prefecture);
  let url = `${weatherURL}${cityID}`;

  let weatherJSONData = JSON.parse(html_to_text(url));
  let weatherDate = weatherJSONData["forecasts"][dateNumber]["date"];
  let weartherTitle = weatherJSONData["title"];
  if (dateNumber == 2) weather = weatherJSONData["forecasts"][dateNumber]["telop"].replace(/　/g,"");
  else weather = weatherJSONData["forecasts"][dateNumber]["detail"]["weather"].replace(/　/g,"");
  let tempMin = weatherJSONData["forecasts"][dateNumber]["temperature"]["min"]["celsius"];
  let tempMax = weatherJSONData["forecasts"][dateNumber]["temperature"]["max"]["celsius"];
  temp = `
最高気温 : ${tempMax}℃
最低気温 : ${tempMin}℃`

  let chanceOfRain0_6 = weatherJSONData["forecasts"][dateNumber]["chanceOfRain"]["T00_06"];
  let chanceOfRain6_12 = weatherJSONData["forecasts"][dateNumber]["chanceOfRain"]["T06_12"];
  let chanceOfRain12_18 = weatherJSONData["forecasts"][dateNumber]["chanceOfRain"]["T12_18"];
  let chanceOfRain18_24 = weatherJSONData["forecasts"][dateNumber]["chanceOfRain"]["T18_24"];
  chanceOfRain = `
${"*".repeat(5)} 降水確率 ${"*".repeat(5)}
0時～6時 : ${chanceOfRain0_6}
6時～12時 : ${chanceOfRain6_12}
12時～18時 : ${chanceOfRain12_18}
18時～24時 : ${chanceOfRain18_24}`

  return `${String(weatherDate)}の${weartherTitle}は${weather}${temp}${chanceOfRain}`;
}