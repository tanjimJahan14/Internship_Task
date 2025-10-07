function login() {
  // Get values from input fields
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  // Check if fields are empty
  if (!username || !password) {
    document.getElementById("message").innerText = "Username or password cannot be empty!";
  } else {
    document.getElementById("message").innerText = "Login successful! Username: " + username;
  }
}
