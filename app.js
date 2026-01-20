const winningMove = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

const boxes = document.getElementsByClassName("cell")
let status = document.getElementById("status")
let isXMove = true
let gameOver = false;
function playerTurn(index) {
    if (gameOver) return;
    if(boxes[index].textContent != ""){
        return
    }
    if (isXMove) {
        boxes[index].textContent = "X"
        boxes[index].classList.add('x')
        status.textContent = "O's turn"    
        isXMove = false

    }
    else {
        boxes[index].textContent = "O"
        boxes[index].classList.add('o')
        status.textContent = "X's turn"
        isXMove = true
    }
    winningMove.forEach((value) => {
        if (boxes[value[0]].textContent != "" &&
            boxes[value[0]].textContent == boxes[value[1]].textContent &&
            boxes[value[0]].textContent == boxes[value[2]].textContent) {
            alert(`${boxes[value[0]].textContent} is Win`)
            gameOver = true;

        }
        console.log(boxes[value[0]])
    })

}

function reset () {
    isXMove = true
    gameOver = false;
    Array.from(boxes).forEach((box) => {
        box.textContent = ''
        box.classList.remove('o', 'x')
    })
    status.textContent = "X's turn"
}