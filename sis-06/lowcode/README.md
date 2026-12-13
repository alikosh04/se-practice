# StockCheck spreadsheet
`StockCheck.xlsx` is a formula-based workbook prepared locally, not an export from a live Google Sheets account. The formula calculation was verified in a local spreadsheet engine (see `../evidence/formula-engine.txt`); Google Sheets itself was not run.

1. Open Google Sheets with a free account, choose File > Import > Upload and select this workbook.
2. Keep the StockCheck sheet. Change the blue cells in columns B and C; D recalculates. For T9 edit B13 away from 3 and back to 3 twice; check the result each time.
3. Compare all cases against `../tests/cases.json`. Keep your own results in report section 5. Save a real screenshot to `../evidence/lowcode-demo.png`. Download the actual sheet as XLSX and replace the provided workbook if desired.
4. Keep sharing Restricted. Do not insert credentials or real records. Treat formula-like text as plain text when testing, not executable spreadsheet expressions.
