const XLSX = require("xlsx");
class ExcelReader {
    static getData(sheetName) {

        // Open workbook
        const workbook = XLSX.readFile("./testData/TestData.xlsx");

        // Select sheet
        const worksheet = workbook.Sheets[sheetName];

        // Check sheet exists
        if (!worksheet) {
            throw new Error(`Sheet '${sheetName}' not found.`);
        }

        // Convert sheet to JSON
        const data = XLSX.utils.sheet_to_json(worksheet);

        return data;
    }

}

module.exports = { ExcelReader };