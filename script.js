const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const button = document.querySelector('.form-btn');
const message = document.querySelector('.message');
const userList = document.querySelector('.user-list');


button.addEventListener('click', () => {
    const name = nameInput.value;
    const email = emailInput.value;

    if(name === '' || email === '' || years === '') {
        message.textContent = "All fields are required!";
        message.style.color = "red";
        return;
    }

    if(name.length < 3) {
        message.textContent = "Your name must have at least 3 letters!";
        message.style.color = "red";
        return;
    }
    if(!email.includes('@')) {
        message.textContent = "Your Email is not valid!";
        message.style.color = "red";
        return;   
    }
    message.textContent = `Thanks for signing up, ${name}!`;
    message.style.color = "green";
})

let users = [];
let editIndex = null;

button.addEventListener('click', () => {
    const name = nameInput.value;
    const email = emailInput.value;

    if (name === '' || email === '') {
        alert('All fields are required!')
        return;
    }
    if(editIndex === null) {
        users.push({name, email})
    } else{
        users[editIndex].name = name;
        users[editIndex].email = email;
        editIndex = null;
        button.textContent = "Save";
    }

    nameInput.value = '';
    emailInput.value = '';

    ShowUsers();
})
function ShowUsers() {
    userList.innerHTML = '';

    users.forEach((user, index) => {
        const li = document.createElement('li');

        li.innerHTML = `
        <span>${user.name} - ${user.email}</span>
        <div class = "actions">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </div>`;

        li.querySelector('.delete').addEventListener('click', () => {
            users.splice(index, 1);
            ShowUsers();
        })
        li.querySelector('.edit').addEventListener('click', () => {
            nameInput.value = user.name;
            emailInput.value = user.email;
            editIndex = index;
            button.textContent = "Edit";
        })
        userList.appendChild(li);
    })
}