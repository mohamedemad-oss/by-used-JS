let input_tasks = document.getElementById("input_tasks");
let btn_tasks = document.getElementById("btn_tasks");
let no_tasks = document.getElementById("no_tasks");
let all_tasks = document.getElementById("all_tasks");
let button_delete_all = document.getElementById("button_delete_all");
let counter = document.querySelectorAll(".counter span");
let validation_message = document.querySelector("#validation_message");

let addcount = () => {
  counter[0].innerHTML = `Total Tasks: ${all_tasks.childElementCount}`;
  let checked_tasks = document.getElementsByClassName("checked");
  counter[1].innerHTML = `Checked Tasks: ${checked_tasks.length}`;
  counter[2].innerHTML = `Unchecked Tasks: ${all_tasks.childElementCount - checked_tasks.length}`;
};
addcount();
let checkEmpty = () => {
  if (all_tasks.childElementCount == 0) {
    no_tasks.classList.remove("none");
    button_delete_all.classList.add("d-none");
  } else {
    no_tasks.classList.add("none");
    button_delete_all.classList.remove("d-none");
  }
};

let add_tasks = () => {
  let task_value = input_tasks.value;
  if (task_value.trim() == "") {
    validation_message.innerHTML = "Please Enter Your Task";
    input_tasks.classList.add("is-invalid");
  } else if (input_tasks.value.length < 3 || input_tasks.value.length > 20) {
    input_tasks.classList.add("is-invalid");
    validation_message.innerHTML = "Please Enter Task Between 3 And 20 Char ";
  } else {
    validation_message.innerHTML = "";
    input_tasks.classList.remove("is-invalid");
    all_tasks.innerHTML += `
  <div class='task alert alert-info'> ${all_tasks.childElementCount + 1} : ${task_value}
  <i class=" delete float-end text-danger fa-solid fa-trash"></i>
   </div>
  `;
    checkEmpty();
    addcount();

    input_tasks.value = "";
  }
};
btn_tasks.addEventListener("click", add_tasks);

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
  }
  checkEmpty();
  addcount();
});

button_delete_all.addEventListener("click", function () {
  if (confirm("Are you sure?")) {
    all_tasks.innerHTML = "";
    checkEmpty();
  }
});
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("task")) {
    if (event.target.classList.contains("checked")) {
      event.target.classList.toggle("checked");
      console.log(event.target.children[0].remove());
      event.target.innerHTML += `  <i class=" delete float-end text-danger fa-solid fa-trash"></i>`;
    } else {
      event.target.classList.toggle("checked");
      console.log(event.target.children[0].remove());
      event.target.innerHTML += `<i class="float-end my-2 fa-solid fa-check"></i>`;
    }
  }
  addcount();
});
