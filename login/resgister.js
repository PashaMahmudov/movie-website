document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signup-form")

 
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault()
    console.log("Sign Up form submitted!")
    
  })
})
