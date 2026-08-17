
let string = "";
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
button.addEventListener('click', (e)=>{
    if(e.target.innerHTML == '='){
        string = eval(string); 
        document.querySelector('input').value = string;
    }else if(e.target.innerHTML == 'C'){
        string = "";
        document.querySelector('input').value = string;
    } 
    else{
console.log(e.target)
string = string + e.target.innerHTML;
document.querySelector('input').value = string;

    }
})
})

// Gets all buttons
// ✔ Loops through them
// ✔ Adds click event
// ✔ Logs the clicked element





// let string = "";
// let buttons = document.querySelectorAll(".button");
// let input = document.querySelector(".input");

// Array.from(buttons).forEach((button) => {
//   button.addEventListener("click", (e) => {
//     let value = e.target.innerText;

//     if (value === "=") {
//       string = eval(string);
//     } else if (value === "C") {
//       string = "";
//     } else {
//       string += value;
//     }

//     input.value = string;
//   });
// });