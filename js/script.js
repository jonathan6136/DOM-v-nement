// Exercice 1
 const btn= document.querySelector('#btn-alert');
 btn.addEventListener('click', () => {
    alert('Bouton cliqué !');
 });
 //Exercice 2 
const Toggle = document.querySelector('#btn-toggle');
const divBox = document.querySelector('#div-box');
 Toggle.addEventListener('click', () => {
    divBox.classList.toggle('hidden');
 });
 //Exercice 3
 const divBoxElement = document.querySelector('#div-box');
 divBoxElement.addEventListener('click', () => {
    divBoxElement.textContent = 'Touché !';
 });
 //Exercice 4 
const hover = document.querySelector('#hover-zone');
 hover.addEventListener('mouseover', () => {
    hover.classList.add('red-bg');
 });
 //Exercice 5 
const hoverZone = document.querySelector('#hover-zone');
 hoverZone.addEventListener('mouseout', () => {
    hoverZone.classList.remove('red-bg');
 });
 
//Exercice 6 
const hoverZoneMouse = document.querySelector('#hover-zone');
 hoverZoneMouse.addEventListener('mouseover', () => {
    hoverZoneMouse.classList.add('red-bg');
    hoverZoneMouse.textContent = "C’est rouge !";
 });
 hoverZoneMouse.addEventListener('mouseout', () => {
    hoverZoneMouse.classList.remove('red-bg');
    hoverZoneMouse.textContent = "Survole-moi !";
 });
 //Exercice 7 
const inputText = document.querySelector('#input-text');
 const textMirror = document.querySelector('#text-mirror');
 inputText.addEventListener('input', () => {
    textMirror.textContent = input.value;
 });
 //Exercice 8 
inputTextSelection = document.querySelector('#input-text');
inputTextSelection.addEventListener('keydown', (event) => {
    if (event.key === "Enter") {
        alert("Validation !");
    }
 });
 //Exercice 9 
const form = document.querySelector('#mon-formulaire');
 form.addEventListener('submit', (event) => {
    event.preventDefault()});
    console.log("Formulaire soumis");

// Exercice 10
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
todoInput.addEventListener(`submit`,(event) => {
todoList = document.createElement("li");
todoList.textContent("");
todoInput.appendChild(todoList);
    event.preventDefault();
});

// Exercice 11
const todoInputText = document.querySelector("#todo-input");
const todoListText = document.querySelector("#todo-list");
todoInputText.addEventListener(`submit`,(event) => {
todoListText = document.createElement("li");
const button ="";
todoListText = button.createElement("x");
button.textContent = "red";
todoListText.textContent("");
todoInputText.appendChild(todoList);
const buttonDelete = todoListText;
buttonDelete.classList.remove("li");
    event.preventDefault();
});






