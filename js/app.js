let elForm = document.querySelector(".form");
let elUserName = document.querySelector(".user__username");
let elUserPassword = document.querySelector(".user__password");
let elUserRole = document.querySelector(".user__role");

elForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    elUserName.value.trim() === "" &&
    elUserPassword.value.trim() === "" &&
    elUserRole.value.trim() === ""
  ) {
    return;
  }

  let userData = {
    username: elUserName.value,
    password: elUserPassword.value,
    role: elUserRole.value,
  };

  createUser(userData);

  // window.location.href = "./users.html";
});

function createUser(obj) {
  fetch("https://6a2e6a55c9776ca6c0c495f2.mockapi.io/users/", {
    method: "POST",
    headers: {
      "Content-type": "Application/json",
    },
    body: JSON.stringify(obj),
  })
    .then((res) => res.json())
    .then((data) => {console.log(data)
      window.location.href = "./users.html"
    });
}
