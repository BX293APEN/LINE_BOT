function csv_load(folderID, csvFileName) {
  const folder = DriveApp.getFolderById(folderID);
  const file = folder.getFilesByName(csvFileName).next();

  // CSVファイルを文字列化
  const tmpCsvString = file.getBlob().getDataAsString();
  const csvString = tmpCsvString.charCodeAt(0) === 0xFEFF ? tmpCsvString.slice(1) : tmpCsvString;
  return Utilities.parseCsv(csvString);
}

function json_load(folderID, jsonFileName) {
  const folder = DriveApp.getFolderById(folderID);
  const file = folder.getFilesByName(jsonFileName).next();

  // JSONファイルを文字列化
  const jsonString = file.getBlob().getDataAsString();
  return JSON.parse(jsonString);
}

function html_to_text(url){
  return UrlFetchApp.fetch(url).getContentText();
}