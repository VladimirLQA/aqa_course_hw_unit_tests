let item_1 = 5;         
console.log(item_1);     

let item_2 = 3;         
console.log(item_2);    

let item_3 = item_1 + item_2;
console.log(item_3);

let item_4 = "Hello World";
console.log(item_4);

console.log(item_3 + item_4);

console.log(item_3 * item_4);

let item_5 = item_3;


let item_6;
let item_6_type;

item_6 = 15;
item_6_type = typeof item_6; 
console.log("item_6 ==", item_6,"item_6_type == ", item_6_type);


let item_7 = String(item_6);  

let item_7_type = typeof item_7;


console.log("item_7 == ", item_7, "item_7_type", item_7_type)


let n = 5;  // Принимаем любое число от 1 до 9

// Создаем строковые версии nn и nnn
let nn = n.toString() + n.toString();       // "55"
let nnn = n.toString() + n.toString() + n.toString(); // "555"

// Складываем как числа
let sum = Number(n) + Number(nn) + Number(nnn);


console.log(sum); // 615, если n = 5