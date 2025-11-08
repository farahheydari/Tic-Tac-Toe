const cells = document.querySelectorAll('.Cell');
const winning =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [6,4,2]
];

let currentPlayer="x"

const handelClick =(e)=>{
    const cell = e.target;
    

    if(cell.textContent===""){
        cell.textContent= currentPlayer;
        
        if(checkWin()){
            alert(currentPlayer + " is win");
            resetGame();
        } else if(bothWin()){
            alert("It's a Draw");
            resetGame();
        } else {
            currentPlayer = currentPlayer ==='x'?"o":"x";
        }
    }
}

const checkWin=()=>{
    return winning.some(combinations =>{
        return combinations.every(index=>{
            return cells[index] && cells[index].textContent === currentPlayer;
        })
    })
}

const bothWin=()=>{
    return [...cells].every(cell=>cell.textContent!=="");
};

const resetGame=()=>{
    cells.forEach((cell)=>{
        cell.textContent="";
    });
    currentPlayer = "x"; 
};

cells.forEach((cell)=>{
    cell.addEventListener('click' , handelClick); 
});
