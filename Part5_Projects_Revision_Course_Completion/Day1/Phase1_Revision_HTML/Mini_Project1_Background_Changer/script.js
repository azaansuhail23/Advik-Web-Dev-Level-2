const changeBtn=document.getElementById("changeBtn");
const colorCode=document.getElementById("colorCode");


// Generate a random HEX color
function generateRandomColor() {

    const randomColor = Math.floor(Math.random() * 16777215);

    const hexColor = "#" + randomColor.toString(16).padStart(6, "0");

    return hexColor;
}

//Note : Functionality of the project

changeBtn.addEventListener("click",function(){

    const newColor=generateRandomColor();

    document.body.style.backgroundColor=newColor;

    colorCode.textContent=newColor;
})