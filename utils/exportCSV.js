const fs = require("fs");
const path = require("path");

function exportToCSV(filename, rows) {
  if (!rows || rows.length === 0) {
    throw new Error("No data to export");
  }

  // Extract headers from object keys
  const headers = Object.keys(rows[0]);

  // Build CSV content
  const csvLines = [
    headers.join(","), // header row
    ...rows.map(row => headers.map(h => row[h]).join(",")) // data rows
  ];

  const csvContent = csvLines.join("\n");

  // Save to file
  const filePath = path.join(__dirname, "..", "exports", filename);
  
  // Ensure "exports" folder exists
  if (!fs.existsSync(path.join(__dirname, "..", "exports"))) {
    fs.mkdirSync(path.join(__dirname, "..", "exports"));
  }

  fs.writeFileSync(filePath, csvContent, "utf8");
  return filePath;
}

module.exports = { exportToCSV };
