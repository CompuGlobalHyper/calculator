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

let x = Number(parseNum(cleanOp)[0])
console.log(x)
let y = Number(parseNum(cleanOp)[1])
console.log(y)
let op = parseOp(cleanOp)
console.log(op)

console.log(operate(x, y, op))

