let box = document.querySelector(".form-box");
let leftside = document.querySelector(".left-side");
let rightside = document.querySelector(".right-side");
let newform = document.querySelector(".newbtn");
let savebtn = document.querySelector(".savebtn");

let components = [
  {
    label: "Username",
    type: "text",
  },
  {
    label: "Mobile no.",
    type: "number",
  },
  {
    label: "Date of Birth",
    type: "date",
  },
  {
    label: "Gender",
    type: "radio",
  },
  {
    label: "E-mail",
    type: "email",
  },
  {
    label: "Submit",
    type: "button",
  },
];

components.forEach((item) => {
  let div = document.createElement("div");
  div.classList.add("component");
  div.innerText = item.label;
  leftside.append(div);

  div.addEventListener("click", () => {
    showinput(item);
  });
});

function showinput(item) {
  let data = document.createElement("div");
  data.classList.add("field");

  let button = document.createElement("button");
  button.classList.add("delete-btn");
  button.innerText = "Delete";

  button.addEventListener("click", () => {
    data.remove();
  });

  data.innerHTML = "";
  data.append(button);
  box.append(data);

  let label = document.createElement("label");
  if (item.type !== "button") {
    label.innerText = item.label;
    data.append(label);
    console.log(label);
  }
  if (item.type === "radio") {
    let gender = document.createElement("div");
    gender.classList.add("gender");
    gender.innerHTML = `
    <label><input type = "radio" name ="gender" >Male </label>
    
    <label><input type = "radio" name ="gender" >Female </label>
    
    <label><input type = "radio" name ="gender" >other </label> 
    `;
    data.append(gender);
    box.append(data);
    return;
  }
  let input = document.createElement("input");
  input.type = item.type;

  if (item.type !== "button" && item.type !== "radio") {
    input.readOnly = true;
  }

  if (item.type === "button") {
    input.value = "Submit";
  } else {
    input.placeholder = "Enter " + item.label;
  }
  console.log(item);

  data.append(input);
  box.append(data);
  data.addEventListener("click", () => editrightside(data));

  savebtn.addEventListener("click", () => {
    savefrom(label.innerText, input.placeholder);
  });
}

function editrightside(data) {
  rightside.innerHTML = `
  <h2>PROPERTIES</h2>
   <p>Select an element to edit its properties</p>
    <label class= "label">Label:<input placeholder = "Enter Label"></label>
    <label class= "placeholder" >Placeholder:<input placeholder = "Enter placeholder"></label>`;

  let label = document.querySelector(".label input");
  let placeholderinput = document.querySelector(".placeholder input");

  let datalabel = data.querySelector("label ");
  let datainput = data.querySelector("input");

  label.oninput = () => {
    datalabel.innerText = label.value;
  };
  placeholderinput.oninput = () => {
    datainput.placeholder = placeholderinput.value;
  };
}

newform.addEventListener("click", () => {
  box.innerHTML = "";
  editrightside();
});

function savefrom(label, placeholder) {
  let saveddata = JSON.parse(localStorage.getItem("form data")) || [];

  let newfield = {
    id: Date.now(),
    label: label,
    placeholder: placeholder,
  };

  saveddata.push(newfield);
  alert("Form saved");
  localStorage.setItem("form data", JSON.stringify(saveddata));
  // localStorage.setItem("placeholder", placeholder);
}
