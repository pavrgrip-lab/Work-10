//scope область видимости 
// Глобальная область видимости 
let a = 10 // Переменная снаружи функции за счет этого ее можно вызывать вне функции 
function scopeScope (){
    console.log (a)
}
scopeScope()

//Вызов перемнной до инициализации ОШИБКА 
console.log(b) // при вызове будет ОШИБКА 
let b = 10

// //Почему VAR устарело 
console.log(c)//при вызове будет undefined
var c = 10

// Функциональная область видимости Переменная доступна только в функции 
let d = 15 // не происходит перезаписывания тк в функции другая область видимости 
function scopeScope1 (){
    let d = 10;
    console.log(d) //Функциональная область видимости 
}
scopeScope1()
console.log(d)//При вызове будет ОШИБКА 

// // Блочная область видимости 
if ( true){
  let a = 15 //переменные доступны только в констекте блока с IF 
  let b = 16  
}
console.log(a)
console.log(b)

//Объект SET 
const set = new Set([1,2,2,3,3,4,4,5,5,])
console.log(set)
// при вызове  массива не будут передаваться одинаковые значения строчные значения зависят от регистра 

//Хостинг Hoisting поднятие перменной при её вызове 
Hello() // при таком вызове будет подниматьтся значение из функции что является ОШИБКОЙ 
function Hello () {
    console.log(110)
}

Hello2() //при вызове стрелочной функции  будет ошибка тк функция сохранена в перменную 
const Hello2 = ( ) => {
    console.log(34)
} 
// // Замыкание способность перменной помнить функцию внутри перемнной 
function one (){
    let num = 1
    function two (){
        console.log(num)
        num++;
    }
    return two
}
const num1 = one() // Не должна быть доступна вне функции , но поскольку мы сохранили функцию в перемнной то она доступна 
num1() // Вызов перемной 
num1()
num1()

function tree (gool) {
    return function (){
        console.log("Hello " + gool )
    }
}
const s = tree("Pablo")
s()
//Прототип - другой объект от которого он наследует свойство 
const user = {
    name : "Pablo",
    sayHi () {
       console.log("Привет")
    }
}
const admin = {}

admin.__proto__ = user

admin.sayHi()

const admin2 ={}

admin2.__proto__ = admin

console.log(admin2.name)
