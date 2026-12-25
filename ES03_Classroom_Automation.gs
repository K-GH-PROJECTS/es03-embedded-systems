/************************************************************
 * ES03 EMBEDDED SYSTEMS – CLASSROOM RECORD AUTOMATION
 *
 * Uses existing Google Spreadsheet and existing Google Form.
 * Dummy student records only.
 *
 * Attendance: 1 = Present, 0 = Absent
 * Attendance threshold: 75%
 *
 * Optional AI summaries:
 * Add GEMINI_API_KEY in Script Properties.
 *
 * Spreadsheet ID is configured below.
 ************************************************************/

const ES03 = {
  spreadsheetId: "1auSzS_FntLbn2McqfrFf1JLP8yqzPQAi0BGNRSIuY08",

  threshold: 0.75,

  students: [
    ["ES03-001", "Aarav Patil"],
    ["ES03-002", "Diya Shah"],
    ["ES03-003", "Ishaan Kulkarni"],
    ["ES03-004", "Meera Joshi"],
    ["ES03-005", "Kabir Deshmukh"],
    ["ES03-006", "Anaya More"],
    ["ES03-007", "Rohan Pawar"],
    ["ES03-008", "Sara Khan"],
    ["ES03-009", "Vedant Jadhav"],
    ["ES03-010", "Ira Naik"],
    ["ES03-011", "Omkar Shinde"],
    ["ES03-012", "Myra Patil"]
  ],

  attendanceHeaders: [
    "Student ID", "Student Name",
    "Class 1", "Class 2", "Class 3", "Class 4",
    "Class 5", "Class 6", "Class 7", "Class 8",
    "Class 9", "Class 10",
    "Present Count", "Classes Held",
    "Attendance %", "Status"
  ],

  marksHeaders: [
    "Student ID", "Student Name",
    "Unit I Quiz /10",
    "Unit II Lab /10",
    "Unit III Coding /10",
    "Unit IV Integration /10",
    "Unit V Project /20",
    "Total /60", "Percentage", "CO Focus"
  ],

  reflectionHeaders: [
    "Timestamp",
    "Topic",
    "AI Summary of Learning",
    "Common Difficulty",
    "One Action for Next Class",
    "Review Status"
  ]
};


/************************************************************
 * 1. MAIN SETUP
 * Run this function once.
 * It uses the existing spreadsheet.
 * It does NOT create a new Google Form or spreadsheet.
 ************************************************************/

function setupES03Classroom() {

  const ss = SpreadsheetApp.openById(ES03.spreadsheetId);

  PropertiesService.getScriptProperties()
    .setProperty("ES03_SPREADSHEET_ID", ES03.spreadsheetId);

  const attendance = getOrCreateSheet_(ss, "Attendance");
  const marks = getOrCreateSheet_(ss, "Marks");
  const summary = getOrCreateSheet_(ss, "Reflection Summary");

  buildAttendance_(attendance);
  buildMarks_(marks);
  buildReflectionSummary_(summary);

  installES03Trigger_();

  Logger.log("ES03 classroom setup completed.");
  Logger.log("Spreadsheet: " + ss.getUrl());
  Logger.log("Next: Link your existing Google Form to this spreadsheet.");
  Logger.log("Then submit a test response.");
}


/************************************************************
 * 2. CREATE OR FIND SHEET
 ************************************************************/

function getOrCreateSheet_(ss, name) {

  let sh = ss.getSheetByName(name);

  if (!sh) {
    sh = ss.insertSheet(name);
  }

  return sh;
}


/************************************************************
 * 3. ATTENDANCE SHEET
 ************************************************************/

function buildAttendance_(sh) {

  sh.clear();

  sh.getRange(1, 1, 1, ES03.attendanceHeaders.length)
    .setValues([ES03.attendanceHeaders]);

  const rows = ES03.students.map((student, index) => {

    const r = index + 2;

    return [
      ...student,
      "", "", "", "", "", "", "", "", "", "",
      `=COUNTIF(C${r}:L${r},1)`,
      `=COUNT(C${r}:L${r})`,
      `=IFERROR(M${r}/N${r},0)`,
      `=IF(N${r}=0,"NO DATA",IF(O${r}<${ES03.threshold},"BELOW THRESHOLD","OK"))`
    ];
  });

  sh.getRange(2, 1, rows.length, 16).setValues(rows);

  sh.getRange(2, 15, rows.length, 1)
    .setNumberFormat("0.0%");

  const validation = SpreadsheetApp.newDataValidation()
    .requireValueInList(["1", "0"], true)
    .setAllowInvalid(false)
    .setHelpText("Enter 1 for Present or 0 for Absent.")
    .build();

  sh.getRange(2, 3, rows.length, 10)
    .setDataValidation(validation);

  sh.setFrozenRows(1);
  sh.setFrozenColumns(2);

  const existingFilter = sh.getFilter();
  if (existingFilter) {
    existingFilter.remove();
  }

  sh.getRange(1, 1, rows.length + 1, 16)
    .createFilter();

  const rules = [
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("BELOW THRESHOLD")
      .setBackground("#f4cccc")
      .setRanges([sh.getRange(2, 16, rows.length, 1)])
      .build(),

    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo("OK")
      .setBackground("#d9ead3")
      .setRanges([sh.getRange(2, 16, rows.length, 1)])
      .build()
  ];

  sh.setConditionalFormatRules(rules);

  styleHeader_(sh, 16);
  sh.autoResizeColumns(1, 16);

  sh.getRange("A16")
    .setValue("Dummy data only. Enter 1 = Present and 0 = Absent.");
}


/************************************************************
 * 4. MARKS SHEET
 ************************************************************/

function buildMarks_(sh) {

  const oldFilter = sh.getFilter();
  if (oldFilter) {
    oldFilter.remove();
  }
  sh.clear();

  sh.getRange(1, 1, 1, ES03.marksHeaders.length)
    .setValues([ES03.marksHeaders]);

  const rows = ES03.students.map((student, index) => {

    const r = index + 2;

    return [
      ...student,
      "", "", "", "", "",
      `=SUM(C${r}:G${r})`,
      `=IFERROR(H${r}/60,0)`,
      ["CO1", "CO2", "CO3", "CO4", "CO5"][index % 5]
    ];
  });

  sh.getRange(2, 1, rows.length, 10)
    .setValues(rows);

  sh.getRange(2, 3, rows.length, 4)
    .setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireNumberBetween(0, 10)
        .setAllowInvalid(false)
        .build()
    );

  sh.getRange(2, 7, rows.length, 1)
    .setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireNumberBetween(0, 20)
        .setAllowInvalid(false)
        .build()
    );

  sh.getRange(2, 9, rows.length, 1)
    .setNumberFormat("0.0%");

  sh.setFrozenRows(1);

  const existingFilter = sh.getFilter();
  if (existingFilter) {
    existingFilter.remove();
  }

  sh.getRange(1, 1, rows.length + 1, 10).createFilter();

  styleHeader_(sh, 10);
  sh.autoResizeColumns(1, 10);
}


/************************************************************
 * 5. REFLECTION SUMMARY SHEET
 ************************************************************/

function buildReflectionSummary_(sh) {

  sh.clear();

  sh.getRange(
    1, 1, 1, ES03.reflectionHeaders.length
  ).setValues([ES03.reflectionHeaders]);

  sh.setFrozenRows(1);

  styleHeader_(sh, 6);
  sh.autoResizeColumns(1, 6);
}


/************************************************************
 * 6. FORMAT HEADERS
 ************************************************************/

function styleHeader_(sh, numberOfColumns) {

  sh.getRange(1, 1, 1, numberOfColumns)
    .setBackground("#1f4e78")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setWrap(true);

  sh.setRowHeight(1, 40);
}


/************************************************************
 * 7. INSTALL FORM SUBMISSION TRIGGER
 ************************************************************/

function installES03Trigger_() {

  const ss = SpreadsheetApp.openById(ES03.spreadsheetId);

  ScriptApp.getProjectTriggers().forEach(trigger => {
    if (trigger.getHandlerFunction() === "handleExitTicketSubmit_") {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger("handleExitTicketSubmit_")
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();

  Logger.log("Exit-ticket submission trigger installed.");
}


/************************************************************
 * 8. HANDLE NEW EXIT-TICKET SUBMISSION
 ************************************************************/

function handleExitTicketSubmit_(e) {

  if (!e || !e.namedValues) {
    throw new Error(
      "This function must be called by a form-submit trigger. Do not run it manually."
    );
  }

  const nv = e.namedValues;

  const get = label => {
    const value = nv[label];
    return value && value.length ? String(value[0]).trim() : "";
  };

  const record = {
    timestamp: new Date().toISOString(),
    studentId: get("Student ID (use dummy ID)"),
    topic: get("Topic / Unit covered"),
    learned: get("What is one important idea you learned today?"),
    unclear: get("What remains unclear or difficult?"),
    confidence: get("How confident are you with today's topic?"),
    support: get("What support or activity would help you next?")
  };

  const ss = SpreadsheetApp.openById(ES03.spreadsheetId);
  const summarySheet = ss.getSheetByName("Reflection Summary");

  if (!summarySheet) {
    throw new Error("Reflection Summary sheet not found.");
  }

  const result = summarizeReflectionBatch_([record]);

  summarySheet.appendRow([
    new Date(),
    record.topic,
    result.summary,
    result.difficulty,
    result.action,
    result.status
  ]);

  Logger.log("New exit-ticket reflection processed.");
}


/************************************************************
 * 9. FIND FORM RESPONSE SHEET
 ************************************************************/

function getResponseSheet_(ss) {

  const requiredHeaders = [
    "Student ID (use dummy ID)",
    "Topic / Unit covered",
    "What is one important idea you learned today?",
    "What remains unclear or difficult?"
  ];

  for (const sh of ss.getSheets()) {
    if (["Attendance", "Marks", "Reflection Summary"].includes(sh.getName())) {
      continue;
    }

    if (sh.getLastRow() < 1) continue;

    const headers = sh.getRange(1, 1, 1, sh.getLastColumn())
      .getDisplayValues()[0].map(h => String(h).trim());

    if (requiredHeaders.every(h => headers.includes(h))) {
      return sh;
    }
  }

  return null;
}


/************************************************************
 * 10. MANUAL SUMMARY OF LATEST FIVE RESPONSES
 ************************************************************/

function summarizeLatestFiveReflections() {

  const ss = SpreadsheetApp.openById(ES03.spreadsheetId);
  const responseSheet = getResponseSheet_(ss);

  if (!responseSheet) {
    Logger.log("Form response tab not found. Link your Google Form to the existing spreadsheet first.");
    return;
  }

  if (responseSheet.getLastRow() < 2) {
    Logger.log("No exit-ticket responses found. Submit at least one response using the Google Form.");
    return;
  }

  const values = responseSheet.getDataRange().getValues();
  const headers = values[0].map(h => String(h).trim());
  const latestRows = values.slice(1).slice(-5);

  const latest = latestRows.map(row => {
    const obj = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
    });
    return {
      studentId: obj["Student ID (use dummy ID)"],
      topic: obj["Topic / Unit covered"],
      learned: obj["What is one important idea you learned today?"],
      unclear: obj["What remains unclear or difficult?"],
      confidence: obj["How confident are you with today's topic?"],
      support: obj["What support or activity would help you next?"]
    };
  });

  const result = summarizeReflectionBatch_(latest);
  const summarySheet = ss.getSheetByName("Reflection Summary");

  summarySheet.appendRow([
    new Date(),
    "Latest " + latest.length + " responses",
    result.summary,
    result.difficulty,
    result.action,
    result.status
  ]);

  Logger.log("Summary generated successfully.");
  Logger.log("Number of responses: " + latest.length);
}


/************************************************************
 * 11. REFLECTION SUMMARY ENGINE
 ************************************************************/

function summarizeReflectionBatch_(records) {

  const key = PropertiesService.getScriptProperties()
    .getProperty("GEMINI_API_KEY");

  const safeRecords = records.map(r => ({
    topic: r.topic || "",
    learned: r.learned || "",
    unclear: r.unclear || "",
    confidence: r.confidence || "",
    support: r.support || ""
  }));

  if (!key) {
    return {
      summary: safeRecords.map(r => r.learned).filter(Boolean).join(" | "),
      difficulty: safeRecords.map(r => r.unclear).filter(Boolean).join(" | "),
      action: "Begin the next class with a short recap and one worked example addressing the most frequently reported difficulty.",
      status: "AI not configured – rule-based draft; teacher review required"
    };
  }

  const prompt =
    "You are an educational teaching assistant for an Embedded Systems course. " +
    "Analyze the following student exit-ticket reflections. " +
    "Do not identify, rank, or evaluate individual students. " +
    "Return only valid JSON with these three keys: " +
    "summary, difficulty, action. " +
    "The action must be exactly one practical next-class teaching action. " +
    "Keep the response concise and educational. " +
    "Reflections: " + JSON.stringify(safeRecords);

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
    encodeURIComponent(key);

  const response = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" }
    }),
    muteHttpExceptions: true
  });

  if (response.getResponseCode() !== 200) {
    Logger.log("Gemini API error: " + response.getContentText());
    return {
      summary: safeRecords.map(r => r.learned).filter(Boolean).join(" | "),
      difficulty: safeRecords.map(r => r.unclear).filter(Boolean).join(" | "),
      action: "Teacher review: begin with a recap and a worked example addressing the reported difficulty.",
      status: "Gemini unavailable – rule-based draft; teacher review required"
    };
  }

  const body = JSON.parse(response.getContentText());
  const raw = body.candidates[0].content.parts
    .map(p => p.text || "")
    .join("")
    .replace(/```json|```/g, "")
    .trim();

  const obj = JSON.parse(raw);

  return {
    summary: obj.summary || "",
    difficulty: obj.difficulty || "",
    action: obj.action || "Start the next class with a short recap.",
    status: "Gemini AI draft – teacher review required"
  };
}


/************************************************************
 * 12. CHECK RESPONSE CONNECTION
 ************************************************************/

function checkES03FormConnection() {

  const ss = SpreadsheetApp.openById(ES03.spreadsheetId);
  const responseSheet = getResponseSheet_(ss);

  if (!responseSheet) {
    Logger.log("Form response sheet NOT FOUND.");
    Logger.log("Open the Google Form > Responses > Link to Sheets > Select existing spreadsheet.");
    return;
  }

  Logger.log("Form response sheet found: " + responseSheet.getName());
  Logger.log("Number of submitted responses: " + Math.max(0, responseSheet.getLastRow() - 1));
  Logger.log("Spreadsheet connection is working.");
}


/************************************************************
 * 13. OPTIONAL MENU
 ************************************************************/

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("ES03 Classroom Tools")
    .addItem("Check Form Connection", "checkES03FormConnection")
    .addItem("Summarize Latest Five Reflections", "summarizeLatestFiveReflections")
    .addToUi();
}
