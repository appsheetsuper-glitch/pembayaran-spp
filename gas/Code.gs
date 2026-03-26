/**
 * Sistem Pembayaran SPP Sekolah - Google Apps Script Backend
 * Author: Professional Full-stack Developer
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Sistem SPP Digital')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ['Siswa', 'Kelas', 'TahunAjaran', 'SPP', 'Transaksi', 'Settings'];
  
  sheets.forEach(name => {
    if (!ss.getSheetByName(name)) {
      const sheet = ss.insertSheet(name);
      // Add headers
      if (name === 'Siswa') sheet.appendRow(['ID', 'Nama', 'NIS', 'KelasID', 'TahunAjaranID']);
      if (name === 'Kelas') sheet.appendRow(['ID', 'Nama']);
      if (name === 'TahunAjaran') sheet.appendRow(['ID', 'Tahun']);
      if (name === 'SPP') sheet.appendRow(['ID', 'TahunAjaranID', 'Nominal']);
      if (name === 'Transaksi') sheet.appendRow(['ID', 'SiswaID', 'Bulan', 'Tahun', 'Nominal', 'Metode', 'Status', 'Tanggal']);
      if (name === 'Settings') {
        sheet.appendRow(['Key', 'Value']);
        sheet.appendRow(['schoolName', 'SMA Negeri 1 Digital']);
        sheet.appendRow(['logoUrl', 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png']);
        sheet.appendRow(['footerText', '© 2026 Sistem Pembayaran SPP Digital']);
        sheet.appendRow(['primaryColor', '#3b82f6']);
        sheet.appendRow(['secondaryColor', '#1e40af']);
        sheet.appendRow(['backgroundColor', '#f8fafc']);
        sheet.appendRow(['buttonColor', '#2563eb']);
        sheet.appendRow(['darkMode', 'false']);
      }
    }
  });
}

function checkLogin(username, password) {
  if (username === 'admin' && password === '123') {
    PropertiesService.getUserProperties().setProperty('isLoggedIn', 'true');
    return true;
  }
  return false;
}

function logoutUser() {
  PropertiesService.getUserProperties().deleteProperty('isLoggedIn');
}

function getSettings() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Settings');
  const data = sheet.getDataRange().getValues();
  const settings = {};
  for (let i = 1; i < data.length; i++) {
    settings[data[i][0]] = data[i][1];
  }
  return settings;
}

function saveSettings(settings) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Settings');
  const data = sheet.getDataRange().getValues();
  for (let key in settings) {
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === key) {
        sheet.getRange(i + 1, 2).setValue(settings[key]);
      }
    }
  }
}

// CRUD generic helpers
function getData(sheetName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
}

function saveData(sheetName, data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  sheet.clear();
  if (data.length === 0) return;
  const headers = Object.keys(data[0]);
  sheet.appendRow(headers);
  data.forEach(item => {
    sheet.appendRow(headers.map(h => item[h]));
  });
}
