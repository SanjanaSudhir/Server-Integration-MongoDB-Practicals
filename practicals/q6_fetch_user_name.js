// Q6. Retrieve user with ID 1 and print the user's name.
async function getUserName() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const user = await response.json();
    console.log("Name:", user.name);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getUserName();
