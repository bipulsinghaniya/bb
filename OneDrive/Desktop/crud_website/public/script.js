// const apiUrl = "http://localhost:3000";

// async function submitForm() {
//   // Get values from inputs
//   const name = document.getElementById("name").value;
//   const age = document.getElementById("age").value;
//   const city = document.getElementById("city").value;

//   // Send data to backend
//   await fetch(apiUrl, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ name, age, city })
//   });

//   // Clear the form
//   document.getElementById("userForm").reset();
// }

// http://localhost:3000/api/users

// async function fun_data() {
//    const result = await fetch(apiUrl, { method: "GET" });
//     const data = await result.json(); // convert response to JSON

//     const container = document.getElementById("showData");
//     container.innerHTML = ""; // clear previous content

//     data.forEach(item => {
//         const div = document.createElement("div");
//         div.classList.add("p-2", "border", "mb-2"); // Tailwind styling (optional)
//         div.innerHTML = `Name: ${item.name}, Age: ${item.age}, City: ${item.city}`;
//         container.appendChild(div);
//     });
// }



//////////////////////////////////////////////////////////////////////////////////////////////////////////



const apiUrl = "http://localhost:3000/api/users";

// Prevent form from refreshing page
document.getElementById("userForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  await submitForm();
});

// Add User
async function submitForm() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const city = document.getElementById("city").value;

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, age, city })
  });

  document.getElementById("userForm").reset();
}



// Function to fetch and display users
async function fun_data() {
  try {
    // Fetch data from the API
    const response = await fetch(apiUrl);
    const users = await response.json();

    // Get the container element
    const container = document.getElementById("showData");

    // Clear any existing content
    container.innerHTML = "";

    console.log(users);
    // Loop through each user and display their info
    users.forEach(user => {
      const userDiv = document.createElement("div");
      userDiv.classList.add("p-2", "border", "mb-2");

      userDiv.innerHTML = `
        Name ${user.name} <br>
        Age:</strong> ${user.age} <br>
        City:</strong> ${user.city}
      `;

      container.appendChild(userDiv);
    });

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
