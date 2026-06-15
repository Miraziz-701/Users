let elTbody = document.querySelector(".tbody");
let elModal = document.querySelector(".modal");
let elUsername = document.querySelector(".modal__username");
let elPassword = document.querySelector(".modal__password");
let elRole = document.querySelector(".modal__role");
let elForm = document.querySelector(".form");
let userId = null
const API = "https://6a2e6a55c9776ca6c0c495f2.mockapi.io/users";

function getUser() {
  fetch(API)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      
       renderUsers(data, elTbody);
    });
}

function renderUsers(arr, parent) {
  parent.innerHTML = "";

  arr.forEach((user) => {
    parent.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.password}</td>
                <td>${user.role}</td>
                <td>
                    <button class="btn edit"><i onclick="editUser('${user.id}')" class="bi bi-pencil-square"></i></button>
                    <button class="btn delete"><i onclick="deleteUser('${user.id}')" class="bi bi-trash"></i></button>
                </td>
            </tr>
        `;
  });
}

getUser();

function deleteUser(id) {
  console.log(id);
  fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: {
      "Content-type": "Application/json",
    },
  });
}

function editUser(id) {
  elModal.style.display = "block";

  userId = id

  fetch(`${API}/${id}`)
    .then((res) => res.json())
    .then((user) => {
      elUsername.value = user.username;
      elPassword.value = user.password;
      elRole.value = user.role;
    });
}

elModal.addEventListener("click", (e) => {
    if (!e.target.closest(".modal__content")) {
        elModal.style.display = "none";
    }
});

elForm.addEventListener('submit', (e) => {
    e.preventDefault()

    let updateUser = {
        username: elUsername.value,
        password: elPassword.value,
        role: elRole.value
    }

    fetch(`${API}/${userId}`, {
      method: "PUT",
      headers: {
        "Content-type": "Application/json",
      },
      body: JSON.stringify(updateUser),
    });
})