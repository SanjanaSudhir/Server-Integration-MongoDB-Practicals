// Q9. Get user ID 4 and print the company name and website.
async function getCompanyAndWebsite() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/4");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const user = await response.json();

    console.log("Company:", user.company.name);
    console.log("Website:", user.website);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getCompanyAndWebsite();
