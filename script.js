const btn = document.querySelector("#btn")
const btn2 = document.querySelector("#eraser")
let mode = "draw"
function handleClick() {
    let size = prompt("enter grid size")
    size = parseInt(size)
    const div = document.querySelector("#container")
    div.innerHTML= ""
    const cellsize = 256/size
    for(let i = 0;i<size*size;i++){
        const cell = document.createElement("div");
        cell.classList.add("cell");
        

        cell.style.width = cellsize + "px";
        cell.style.height = cellsize + "px"
        cell.addEventListener("mouseover",() =>{
            if (mode==="draw"){
                cell.style.backgroundColor= "blue"
            }
            else if (mode=== "erase"){
                cell.style.backgroundColor = "grey"
            }
        });
        div.appendChild(cell)
       
      
}


}
btn2.addEventListener("click", () => {
    mode = "erase";
});

btn.addEventListener("click", handleClick)









