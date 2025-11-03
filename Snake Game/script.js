const container = document.querySelector('.container')
let scoree = document.querySelector('.score span')
let speed = 300;
let inputDir = { x: 0, y: 0 }
let score = 0
let snakeArr = [{
    x: 3,
    y: 4,
}]

let food = {
    x: 13,
    y: 11
}
function isCollide(snake) {
    // If the head collides with the body
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }
    // If the head touches the wall
    if (
        snake[0].x <= 0 || snake[0].x > 16 ||
        snake[0].y <= 0 || snake[0].y > 16
    ) {
        return true;
    }

    // return false;
}

// obj.classList.add('head')
let snakeFood = document.createElement('div')
setInterval(() => {
    gameEngine()

}, speed)


function gameEngine() {
    //   part1:updating snake array and food


    if (isCollide(snakeArr)) {
        inputDir = { x: 0, y: 0 }
        alert("Game Over, Press any key to start game")
        snakeArr = [{
            x: 10,
            y: 10,
        },]
        score = 0
    }

    // if eaten food
    if (snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
        snakeArr.unshift({ x: snakeArr[0].x + inputDir.x, y: snakeArr[0].y + inputDir.y })
        food = { x: Math.round(2 + 12 * Math.random()), y: Math.round(2 + 12 * Math.random()) }
        score++
        scoree.innerHTML = score
    }
    if (score == 3) {
        console.log('touch border')
        inputDir = { x: 0, y: 0 }
        alert("Congratulation You have won the match")
        snakeArr = [{
            x: 10,
            y: 10,
        },]
        score = 0
        speed = speed - 200;
    }

    // moving the snake
    for (let i = snakeArr.length - 2; i >= 0; i--) {
        snakeArr[i + 1] = { ...snakeArr[i] }

    }
    snakeArr[0].x = snakeArr[0].x + inputDir.x
    snakeArr[0].y = snakeArr[0].y + inputDir.y
    // part2:display the snake and food

    container.innerHTML = ''
    snakeArr.forEach((e, index) => {
        let snakeElement = document.createElement('div')
        snakeElement.style.gridRowStart = e.y
        snakeElement.style.gridColumnStart = e.x
        snakeElement.classList.add('head')
        container.appendChild(snakeElement)
    })
    // display food
    let foodElement = document.createElement('div')
    foodElement.style.gridRowStart = food.y
    foodElement.style.gridColumnStart = food.x
    foodElement.classList.add('food')
    container.appendChild(foodElement)


}

window.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            inputDir.x = 0;
            inputDir.y = -1;
            break;
        case 'ArrowDown':
            inputDir.x = 0;
            inputDir.y = 1;
            break;
        case 'ArrowRight':
            inputDir.x = 1;
            inputDir.y = 0;
            break;
        case 'ArrowLeft':
            inputDir.x = -1;
            inputDir.y = 0;
            break;
    }

})



// function myDisplayer(some) {
//     console.log(some)
//     //  console.log('zindagi ka barosa nhi')
// }

// function myCalculator(num1, num2, myCallback) {
//     let sum = num1 + num2;
//     myCallback(sum);
// }
// myCalculator(5, 5, myDisplayer);
// myCalculator(5, 5, function (some) {
//     console.log(some)
// })
// let x = myDisplayer
// function fore(arr, callback) {
//     for (let i = 0; i < arr.length; i++) {
//         callback(i, arr[i], arr)
//     }
// }



// let arr = [1, 2, 3, 4, 5]
// console.dir(arr)
// fore(arr, function (a, i, ar) {
//     console.log(`${a} ,${i} ,${ar}`)
// })