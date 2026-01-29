let options = document.querySelectorAll(".options button");
let screen = document.querySelector(".screen");

let form = document.createElement("form");
form.classList.add("form");

screen.append(form);
options.forEach((option) => {
  option.addEventListener("click", () => {
    let type = option.dataset.type;

    if (type === "radio") {
      let div = document.createElement("div");
      div.classList.add("gender-group");
      div.innerHTML = `Gender:
    <label> <input type = "radio" name = "gender"> Male </label>
    <label> <input type = "radio"name = "gender" > Female </label>
    <label> <input type = "radio" name = "gender"> Other</label> `;
      form.append(div);
    }
    if (type === "age") {
      let age = document.createElement("div");
      age.classList.add("age");
      age.innerHTML = `Date of birth:
          <input type = "date">
          `;
      form.append(age);
    }

    if (type === "email") {
      let email = document.createElement("div");
      email.classList.add("email");
      email.innerHTML = `Email:
          <input type = "email" placeholder = "Enter email">
          `;
      form.append(email);
    }
    if (type === "input") {
      let input = document.createElement("div");
      input.classList.add("input");
      input.innerHTML = `Username :
          <input type = "text" placeholder = "  Username">`;

      form.append(input);
    }
    if (type === "number") {
      let number = document.createElement("div");
      number.classList.add("number");
      number.innerHTML = `Phone no.:
          <input type = "number" placeholder = "Enter Phone number">
          `;
      form.append(number);
    }

    if (type === "button") {
      let button = document.createElement("button");
      button.innerHTML = "Submit";
      form.append(button);
    }
  });
});
