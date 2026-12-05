// Q10. Fetch user ID 1 and handle request errors with catch().
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Request failed");
    }

    return response.json();
  })
  .then((user) => console.log(user))
  .catch((error) => console.error("Error:", error.message));
