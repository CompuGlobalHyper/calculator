const addNum = function (x, y){
    return x + y
}

const subNum = function (x, y){
    return x - y
}

const multNum = function (x, y){
    return x * y
}

const divNum = function (x, y){
    if (y === 0){
        return "You can't divide by 0!"
    } else {
        return x / y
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
      return numArr  ;
    } else if (str.includes("-")) {
        let numArr = str.split("-")
        return numArr
    } else if (str.includes("*")) {
        let numArr = str.split("*")
        return numArr;
    }  else if (str.includes("/")) {
        let numArr = str.split("/")
        return numArr
    }
}

let parseOp = function (str) {
    if (str.includes("+")) {
      let op = "+";
      return op;
    } else if (str.includes("-")) {
        let op = "-";
        return op;
    } else if (str.includes("*")) {
        let op = "*";
        return op;
    }  else if (str.includes("/")) {
        let op = "/";
        return op;
    }
}

/*let operation = prompt("Please enter your operation:");
let cleanOp = operation.replace(/\s/g, '');*/

let operation = ""
let screen = document.querySelector("#screen")

let clear = document.querySelector("#reset")
reset.addEventListener('click', () => {
    operation = ""
    screen.textContent = operation
    console.log(operation)
})
let seven = document.querySelector("#seven")
seven.addEventListener('click', () => {
    operation += '7'
    screen.textContent = operation
    console.log(operation)
})
let eight = document.querySelector("#eight")
eight.addEventListener('click', () => {
    operation += '8'
    screen.textContent = operation
    console.log(operation)
})
let nine = document.querySelector("#nine")
nine.addEventListener('click', () => {
    operation += '9'
    screen.textContent = operation
    console.log(operation)
})
let add = document.querySelector("#add")
add.addEventListener('click', () => {
    if (!operation){
        operation = ""
    } else {
    operation += '+'
    screen.textContent = operation
    console.log(operation)}
})
let four = document.querySelector("#four")
four.addEventListener('click', () => {
    operation += '4'
    screen.textContent = operation
    console.log(operation)
})
let five = document.querySelector("#five")
five.addEventListener('click', () => {
    operation += '5'
    screen.textContent = operation
    console.log(operation)
})
let six = document.querySelector("#six")
six.addEventListener('click', () => {
    operation += '6'
    screen.textContent = operation
    console.log(operation)
})
let sub = document.querySelector("#sub")
sub.addEventListener('click', () => {
    if (!operation){
        operation = ""
    } else {
    operation += '-'
    screen.textContent = operation
    console.log(operation)}
})
let one = document.querySelector("#one")
one.addEventListener('click', () => {
    operation += '1'
    screen.textContent = operation
    console.log(operation)
})
let two = document.querySelector("#two")
two.addEventListener('click', () => {
    operation += '2'
    screen.textContent = operation
    console.log(operation)
})
let three= document.querySelector("#three")
three.addEventListener('click', () => {
    operation += '3'
    screen.textContent = operation
    console.log(operation)
})
let mult = document.querySelector("#mult")
mult.addEventListener('click', () => {
    if (!operation){
        operation = ""
    } else {
    operation += '*'
    screen.textContent = operation
    console.log(operation)}
})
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
    operation += '0'
    screen.textContent = operation
    console.log(operation)
})
let equals = document.querySelector("#equals")
equals.addEventListener('click', () => {
    operation += '='
    screen.textContent = operation
    console.log(operation)
})
let div = document.querySelector("#div")
div.addEventListener('click', () => {
    if (!operation){
        operation = ""
    } else {
    operation += '/'
    screen.textContent = operation
    console.log(operation)}
})





/*let x = Number(parseNum(cleanOp)[0])
console.log(x)
let y = Number(parseNum(cleanOp)[1])
console.log(y)
let op = parseOp(cleanOp)
console.log(op)

console.log(operate(x, y, op))*/

