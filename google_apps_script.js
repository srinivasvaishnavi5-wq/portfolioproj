// 1. Create a new Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Paste this code into Code.gs
// 4. Click Deploy > New Deployment
//    - Select Type: Web App
//    - Description: "Contact Form"
//    - Execute as: "Me" (your email)
//    - Who has access: "Anyone"
// 5. Click Deploy
// 6. Copy the "Web App URL" (ends in /exec)
// 7. Add the URL to your .env file: VITE_GOOGLE_SCRIPT_URL=your_url_here

function doPost(e) {
    var lock = LockService.getScriptLock();
    lock.tryLock(10000);

    try {
        var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
        // If sheet doesn't exist, create it
        if (!sheet) {
            sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("Sheet1");
        }

        var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
        var nextRow = sheet.getLastRow() + 1;

        // Parse parameters
        // We expect basic fields: name, email, message
        // You can add more matching the name="" attributes in your HTML form
        var timestamp = new Date();
        var name = e.parameter.name;
        var email = e.parameter.email;
        var message = e.parameter.message;

        // Setup headers if empty
        if (headers.length === 0 || headers[0] === "") {
            sheet.appendRow(["Timestamp", "Name", "Email", "Message"]);
        }

        sheet.appendRow([timestamp, name, email, message]);

        return ContentService
            .createTextOutput(JSON.stringify({ "result": "success" }))
            .setMimeType(ContentService.MimeType.JSON);
    } catch (e) {
        return ContentService
            .createTextOutput(JSON.stringify({ "result": "error", "error": e }))
            .setMimeType(ContentService.MimeType.JSON);
    } finally {
        lock.releaseLock();
    }
}

function setup() {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName('Sheet1');
    sheet.getRange("A1:D1").setValues([["Timestamp", "Name", "Email", "Message"]]);
}
