const addNum = function (x, y){
    return Math.round((x + y) * 10000000) / 10000000
}

const subNum = function (x, y){
    return Math.round((x - y) * 10000000) / 10000000
}

const multNum = function (x, y){
    return Math.round((x * y) * 10000000) / 10000000
}

const divNum = function (x, y){
    if (y === 0){
        return "You can't divide by 0!"
    } else {
        return Math.round((x / y) * 10000000) / 10000000
    }
}

let operate = function (x, y, op) {
    switch (op) {
        case "+":
            return addNum(x, y)
        case "-":
            return subNum(x, y)
        case "*":
            return multNum(x, y)
        case "/":
            return divNum(x, y)
    }
}

let parseNum = function (str) {
    if (str.includes("+")) {
      let numArr = str.split("+");
      return numArr;
    } else if (str.includes("*")) {
        let numArr = str.split("*")
        return numArr;
    }  else if (str.includes("/")) {
        let numArr = str.split("/")
        return numArr
    } else if (str.includes("-")){
        let numArr = str.split("-")
        if (str.substring(0, 1) == "-"){
            numArr[1] = "-" + numArr[1]
            numArr.shift()
            console.log(numArr)
        }
        return numArr
    }
}

let parseOp = function (str) {
    if (str.substring(1, str.length).includes("+")) {
      let op = "+";
      return op;
    } else if (str.substring(1, str.length).includes("-" )) {
        let op = "-";
        return op;
    } else if (str.substring(1, str.length).includes("*" )) {
        let op = "*";
        return op;
    }  else if (str.substring(1, str.length).includes("/" )) {
        let op = "/";
        return op;
    }
}

/*let operation = prompt("Please enter your operation:");
let cleanOp = operation.replace(/\s/g, '');*/

let operation = "";
let screen = document.querySelector("#screen");
let opTrigger = 0;

let numClick = function (num) {
    if (operation == "0" || operation == "You can't divide by 0!" || operation == NaN){
        operation = ""
        operation += num
        screen.textContent = operation
        console.log(operation)
    } else {
    operation += num
    screen.textContent = operation
    console.log(operation)
    }
}

let opClick = function (op) {
    let tempStr = operation.toString()
    operation = tempStr
    if (operation == "You can't divide by 0!" ){
        operation = ""
    } else if (["+", "-", "*", "/"]
        .some(operator => operation.substring(operation.length - 1, operation.length))) {
        tempStr = operation.substring(0, operation.length - 1)
        tempStr += op
        operation = tempStr
        screen.textContent = operation
        console.log(operation)
    } else if ((operation.substring(1, operation.length).includes("+") ||
        operation.substring(1, operation.length).includes("-") ||
        operation.substring(1, operation.length).includes("*") ||
        operation.substring(1, operation.length).includes("/"))) {
            equalsClick()
            if (operation != "You can't divide by 0!"){
               operation += op
                screen.textContent = operation
                console.log(operation) 
            }
    } else if ((operation) || op !== "-"){
        operation += op
        screen.textContent = operation
        console.log(operation)
    }
}

let equalsClick = function () {
    let x = Number(parseNum(operation)[0])
    console.log(x)
    let y = Number(parseNum(operation)[1])
    console.log(y)
    let op = parseOp(operation)
    console.log(op)
    operation = operate(x, y, op)
    opTrigger++
    screen.textContent = operation
    console.log(operation)
}
let clear = document.querySelector("#reset")
reset.addEventListener('click', () => {
    operation = ""
    screen.textContent = operation
    console.log(operation)
})
let seven = document.querySelector("#seven")
seven.addEventListener('click', () => numClick('7'))

let eight = document.querySelector("#eight")
eight.addEventListener('click', () => numClick('8'))

let nine = document.querySelector("#nine")
nine.addEventListener('click', () => numClick('9'))

let add = document.querySelector("#add")
add.addEventListener('click', () => opClick("+"))

let four = document.querySelector("#four")
four.addEventListener('click', () => numClick('4'))

let five = document.querySelector("#five")
five.addEventListener('click', () => numClick('5'))

let six = document.querySelector("#six")
six.addEventListener('click', () => numClick('6'))

let sub = document.querySelector("#sub")
sub.addEventListener('click', () => opClick("-"))

let one = document.querySelector("#one")
one.addEventListener('click', () => numClick('1'))

let two = document.querySelector("#two")
two.addEventListener('click', () => numClick('2'))

let three= document.querySelector("#three")
three.addEventListener('click', () => numClick('3'))

let mult = document.querySelector("#mult")
mult.addEventListener('click', () => opClick("*"))

let del = document.querySelector("#delete")
del.addEventListener('click', () => {
    let tempStr = ""
    for (let i = 0; i < operation.length - 1 ; i++){
        tempStr += operation.substring(i, i + 1)
    }
    operation = tempStr
    screen.textContent = operation
    console.log(operation)
})
let zero = document.querySelector("#zero")
zero.addEventListener('click', () => {
    if (operation != "0") {
        (numClick('0'))
    }
})

let equals = document.querySelector("#equals")
equals.addEventListener('click', () => equalsClick())

let div = document.querySelector("#div")
div.addEventListener('click', () => opClick("/"))
