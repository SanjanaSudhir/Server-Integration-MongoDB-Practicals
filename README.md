# Server Integration and MongoDB Connectivity – Practicals

**Student:** Sanjana Sudhir Ullal  
**Register Number:** 2462360

This project contains the 10 practical exercises from the CIA practical section, organized as separate files for use in Visual Studio Code.

## Requirements
- Visual Studio Code
- Node.js 18 or later (for the JavaScript Fetch API exercises)

## Open and run in VS Code
1. Extract the ZIP file.
2. Open the extracted `Server_Integration_MongoDB_Practicals` folder in VS Code (`File → Open Folder`).
3. Open the VS Code terminal (`Terminal → New Terminal`).
4. Check Node.js is installed:
   ```bash
   node --version
   ```
5. Run a JavaScript practical from the project root. For example:
   ```bash
   node practicals/q2_student_name_city.js
   ```

Run any of Q2–Q4 and Q6–Q10 in the same way, replacing the filename. Q1 is a JSON data file and Q5 is an XML document, so open those files in VS Code to inspect their contents.

## Practical files
| Question | File |
|---|---|
| Q1 – Student JSON object | `practicals/q1_student.json` |
| Q2 – Display student name and city | `practicals/q2_student_name_city.js` |
| Q3 – Parse JSON string | `practicals/q3_json_parse.js` |
| Q4 – Convert object to JSON text | `practicals/q4_json_stringify.js` |
| Q5 – Student XML document | `practicals/q5_student.xml` |
| Q6 – Fetch user ID 1 and print name | `practicals/q6_fetch_user_name.js` |
| Q7 – Fetch user ID 3 and print phone | `practicals/q7_fetch_user_phone.js` |
| Q8 – Fetch all users and print names | `practicals/q8_fetch_all_names.js` |
| Q9 – Fetch user ID 4 and print company and website | `practicals/q9_fetch_company_website.js` |
| Q10 – Fetch user ID 1 with error handling | `practicals/q10_fetch_error_handling.js` |

The Fetch API exercises require an internet connection to reach JSONPlaceholder.
