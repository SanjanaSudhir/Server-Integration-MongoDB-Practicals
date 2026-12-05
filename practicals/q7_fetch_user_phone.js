// Q7. Retrieve user ID 3 and display the user's phone number.
async function getUserPhone() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/3");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const user = await response.json();
    console.log("Phone:", user.phone);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getUserPhone();
