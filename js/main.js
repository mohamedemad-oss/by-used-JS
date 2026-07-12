let input_tasks = document.getElementById("input_tasks");
let btn_tasks = document.getElementById("btn_tasks");
let no_tasks = document.getElementById("no_tasks");
let all_tasks = document.getElementById("all_tasks");

let checkEmpty = () => {
  if (all_tasks.childElementCount == 0) {
    no_tasks.classList.remove("none");
  } else {
    no_tasks.classList.add("none");
  }
};

let add_tasks = () => {
  let task_value = input_tasks.value;
  all_tasks.innerHTML += `
  <div class='alert alert-info'>  ${task_value}
  <i class=" delete float-end text-danger fa-solid fa-trash"></i>
   </div>
  `;
  checkEmpty();
  input_tasks.value = "";
};
btn_tasks.addEventListener("click", add_tasks);

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
  }
  checkEmpty();
});
