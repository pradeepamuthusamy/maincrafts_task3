const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let message = document.getElementById("message").value.trim();
let error = document.getElementById("error");

if(name === "" || email === "" || message === ""){

error.textContent = "All fields are required!";
return;

}

let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

submissions.push({
name:name,
email:email,
message:message
});

localStorage.setItem("submissions", JSON.stringify(submissions));

alert("Form submitted successfully!");

form.reset();

});

}


/* Display submissions */

const dataList = document.getElementById("dataList");

if(dataList){

let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

submissions.forEach(function(data){

let row = `
<tr>
<td>${data.name}</td>
<td>${data.email}</td>
<td>${data.message}</td>
</tr>
`;

dataList.innerHTML += row;

});

}