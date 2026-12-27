



const container = document.querySelector("#container");

container.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);

    if (target && target.classList.contains("square")) {
        paint(target);
    }
});

function paint(square) {
    if (square.style.backgroundColor === "") {
        square.style.backgroundColor = randomColor();
    }
}


function createGrid(size)  {
for (let i = 0; i < size * size ; i++) {
    const square = document.createElement("div");
    square.classList.add("square");


    square.style.width = 100 / size + "%";
    square.style.height = 100 / size + "%";

    


   square.addEventListener("mouseenter", () => paint(square));
square.addEventListener("click", () => paint(square));




    container.appendChild(square);  

    }
}





createGrid(16);



const button = document.querySelector("#resize");

button.addEventListener("click", () => {
    const size = Number(prompt("Squares per side (1-100):"));
    if (size < 1 || size >  100 || !Number.isInteger(size)) return;  
    console.log("valid:", size);

    container.innerHTML= "";
    createGrid(size);
});



function randomColor() {
    const colors = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];
    return colors[Math.floor(Math.random() * colors.length)];
}   

