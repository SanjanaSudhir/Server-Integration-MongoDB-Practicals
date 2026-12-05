// Q3. Convert a JSON string into a JavaScript object and display the name.
const studentText = '{"name":"Ravi","age":24}';

const studentData = JSON.parse(studentText);

console.log("Name:", studentData.name);
