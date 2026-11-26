const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.getElementsByTagName("button")[0];
const div = document.querySelector("#myDiv"); 
function handleEvent(event) {
console.log(event.target);
if (event.target.id === "content") {
    div.innerHTML = event.target.value;
}
else if (event.target.id === "color" && checkbox.checked) {
    div.style.backgroundColor = event.target.value;
}
else if (event.target === button) {
    div.innerHTML = "";
}
}
checkbox.addEventListener("change", function() {
    div.style.backgroundColor = textfields[0].value;
});
textfields[0].addEventListener("input", handleEvent);
textfields[1].addEventListener("input", handleEvent);
button.addEventListener("click", function() {
    div.innerHTML = "";
});

