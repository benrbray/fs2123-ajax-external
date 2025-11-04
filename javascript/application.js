import Swal from "sweetalert2"

// console.log("Hello from JavaScript!");

// const url = "https://api.github.com/users/benrbray";

// Promise<T> is a placeholder for a value of type T
// Promise<Response>
// fetch(url).then((response) => {
//   console.log("response came back!");
//   response.json().then((json) => {
//     console.log(json)
//   })
// })

/////////////////////////////////////

// fetch(url)      Promise<Response>
// applied a function that converts Response -> number
// this resulted in a Promise<number>
// Promise<number>
// const result = fetch(url).then(response => response.status)
// console.log(result);

// Promise<Response>
// const result = fetch(url)
// console.log(result)

// // Promise<Promise<any>>
// // Promise<any>
// const result = fetch(url)
//   .then(response => response.json())
//   .then(json => console.log(json))


// console.log(result);

// result.then(r => console.log(r))

// console.log("goodbye");

// what comes next?
// --> oh, a promise has been resolved!  let's run the callback...

// some long running computation....

//// USER SIGN-UP EXAMPLE ////

const baseUrl = "https://reqres.in/api"

const formElement = document.getElementById("form");
// const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");

formElement.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value;
  const password = passInput.value;
  // const username = usernameInput.value;

  fetch(`${baseUrl}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": "reqres-free-v1"
    },
    body: JSON.stringify({
      // username: username,
      email: email,
      password: password
    })
  })
   .then(response => {
      if (response.status === 200) {
        Swal.fire({title: 'Success', text: 'You are connected', icon: 'success'})
      } else {
        Swal.fire({title: 'Error!', text: 'Oups! Something went wrong', icon: 'error'})
      }
   })
});