const cells = document.querySelectorAll(".cell");
const winnerText = document.getElementById("winner");
const winBoard = document.querySelector(".win_board");
const winLine = document.getElementById("winLine");

let currentPlayer = "X";
let gameOver = false;

const winningPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];


cells.forEach((cell,index)=>{

    cell.addEventListener("click",()=>{

        if(
            cell.innerHTML !== "" ||
            gameOver
        ){
            return;
        }

        if(currentPlayer === "X"){

            cell.innerHTML =
            `<i class="fa-solid fa-xmark icon-x"></i>`;

            cell.dataset.value = "X";

            currentPlayer = "O";

        }else{

            cell.innerHTML =
            `<i class="fa-regular fa-circle icon-o"></i>`;

            cell.dataset.value = "O";

            currentPlayer = "X";
        }

        checkWinner();
    });
});

function checkWinner(){

    winningPatterns.forEach((pattern,index)=>{

        const a = cells[pattern[0]].dataset.value;
        const b = cells[pattern[1]].dataset.value;
        const c = cells[pattern[2]].dataset.value;

        if(
            a &&
            a === b &&
            b === c
        ){

            gameOver = true;

            winnerText.innerHTML =
            `PLAYER ${a} WINS!`;

            winBoard.classList.remove("hidden");

            drawWinningLine(index);

        }
    });
}

function drawWinningLine(index){

    winLine.style.display = "block";

    const lines = [
        {
            width:"100%",
            top:"16.5%",
            left:"0%",
            rotate:"0deg"
        },

        {
            width:"100%",
            top:"49.5%",
            left:"0%",
            rotate:"0deg"
        },

        {
            width:"100%",
            top:"83%",
            left:"0%",
            rotate:"0deg"
        },
        {
            width:"95%",
            top:"0%",
            left:"16%",
            rotate:"90deg"
        },

        {
            width:"95%",
            top:"0%",
            left:"50%",
            rotate:"90deg"
        },

        {
            width:"95%",
            top:"0%",
            left:"83%",
            rotate:"90deg"
        },

     {
    width:"130%",
    top:"3%",
    left:"0%",
    rotate:"37deg"
},

{
    width:"130%",
    top:"97%",
    right:"0%",
    rotate:"-38deg"
}
    ];

    const line = lines[index];

    winLine.style.width = line.width;
    winLine.style.top = line.top;
    winLine.style.left = line.left;

    winLine.style.transform =
    `rotate(${line.rotate})`;
}


function resetGame(){

    cells.forEach(cell=>{

        cell.innerHTML = "";

        cell.dataset.value = "";
    });

    currentPlayer = "X";

    gameOver = false;

    winBoard.classList.add("hidden");

    winLine.style.display = "none";
}