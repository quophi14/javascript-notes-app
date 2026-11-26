
// Add variables to the element using thier querySelectors
// for .notes-container and .btn
const notesContainer = document.querySelector(".notes-container");
const craeteBtn = document.querySelector(".btn");
// using 'let' declare add a querySelectorAll 
let notes = document.querySelectorAll(".input-box");
// for all element having the .input-box



// add a click event listener to the button 
craeteBtn.addEventListener("click", () => {
    const inputPara = document.createElement("p");
    const image = document.createElement("img");
    inputPara.classList.add("input-box");
    inputPara.setAttribute("contenteditable", "true");
    image.src = "images/delete.png";
    notesContainer.appendChild(inputPara);
    inputPara.appendChild(image);
    saveNotes();
})
// inside the function, create a paragraph element,
// create an image element
//add the 'input-box" className to the paragraph element
// set the paragraph element's Attribute of contenteditable to true//
// set the image's element src to delet.png
// append the image element as a child 
// of  the paragraph element which is then appended as a child of notesContainer element
function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("myNotes") || "";
}

showNotes();

// add the event listener to handle the delete btn on notescontainer
// using the ele as a parameter,
// if the ele's target's tagName is the equeal to image, remove that ele  from parent that note
notesContainer.addEventListener("click", (event) => {
    if (event.target.tagName === "IMG"){
        event.target.parentElement.remove();
        saveNotes();
    } 
})



notesContainer.addEventListener("input", () => {
    saveNotes();
})

function saveNotes(){
    localStorage.setItem("myNotes", notesContainer.innerHTML);
}
// Adding the local storage to add the notes in a function
// creat a function called saveNotes()
// inside the function, call the local storage with a set item key 
// and a string data to store the note data i.e the notesContainer textContent
// call the fucntion after deleting a note to store current data


// add an else if statement in the notesContainer listener
// in the else if clause, if the ele's target's tagName is a P, 
//assign all the querySelector with the 'input-box' className to 
// the notes variable
// call the forEach method on the notes variable
// at every iteration, call the onKeyup method and assign a function
// to it, inside the function, call the saveNotes fucntion

// add a function to show notes 
// inside the function, 
// call the localstorage's getItem method with it's key and 
// assign it to NotesContainer's textContent
// call the function showNotes

document.addEventListener("keydown", event => {
    if (event.key === "Enter" && event.target.isContentEditable){
        
        event.preventDefault();
        document.execCommand("insertLineBreak");
    }
})
// add a 'keydown' event listener to the document with the event para
// check the event key, if it's Enter, 
// call the execCommend on the docuement and insertLineBreak
// prevent the default behaviour of the notes
