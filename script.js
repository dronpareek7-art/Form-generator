let options = document.querySelectorAll(".options button");
let screen = document.querySelector(".screen");

let form = document.createElement("form");
form.classList.add("form");

screen.append(form);

function createDelbtn(innerHTML) {
  let box = document.createElement("div");
  box.classList.add("box");

  let del = document.createElement("button");
  del.classList.add("delete-btn");
  del.innerText = "Delete";

  del.addEventListener("click", () => {
    box.remove();
  });
  box.innerHTML = innerHTML;
  box.append(del);

  form.append(box);
}

options.forEach((option) => {
  option.addEventListener("click", () => {
    let type = option.dataset.type;

    if (type === "radio") {
      createDelbtn(`Gender:
    <label> <input type = "radio" name = "gender"> Male </label>
    <label> <input type = "radio"name = "gender" > Female </label>
    <label> <input type = "radio" name = "gender"> Other</label> `);
      form.append(div);
    }
    if (type === "age") {
      createDelbtn(`Date of birth:
          <input type = "date">
          `);
      form.append(age);
    }

    if (type === "email") {
      createDelbtn(`Email:
          <input type = "email" placeholder = "Enter email">
          `);
      form.append(email);
    }
    if (type === "input") {
      createDelbtn(`Username :
          <input type = "text" placeholder = "  Username">`);

      form.append(input);
    }
    if (type === "number") {
      createDelbtn(`Phone no.:
          <input type = "number" placeholder = "Enter Phone number">
          `);
      form.append(number);
    }

    if (type === "button") {
      let button = document.createElement("button");
      button.innerHTML = "Submit";
      form.append(button);
    }
  });
});
