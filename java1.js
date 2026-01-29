// alert("hello world" + 100)
// a=1;
// b=2;
// a=200;
// // document.writeln(a+b)
// a=20;
// b=30;
// var a=50;
// document.writeln("a+b <b>", a+b);
// const a=20;
// const b=30;
//  const a=30
// document.writeln(a+b)


// operators


// (a>b && b!=a ) || (v==f || d<q)
// let num = prompt('enter')
// if(num%2==0){document.writeln('it is even')}
// else if(num%2==1){'it is odd'}
// else(document.writeln('enter correct'))
// let num1 =+prompt('Enter The First Number')
// let num2=+ prompt('Enter Second Number')
// let oper = prompt("Enter Operator (+,-,*,/)")

// switch(oper){
// case "+":
//     document.writeln('The addition is ' , num1+num2)
//     break
//     case "-":
//     document.writeln('The Subtraction is ' , num1-num2)
//     break
//     case "*":
//     document.writeln('The Multiplication is ' , num1*num2)
//     break
//     case "/":
//     document.writeln('The Devide is ' , num1/num2)
//     break
//     default:
//         document.writeln('Invalid credentials')
//     break
// }

// let d = new Date().getDate()
// let d = new Date().getDay()
// let d = new Date().getFullYear()
// let d = new Date().getMonth() + 1
// let d = new Date().getTime()
// let d = new Date().getHours()
// let d = new Date().getMinutes()
// let d = new Date().getSeconds()

// let d = new Date(y,m,Date,hours,min,sec , ms)

// let d = new Date(1971 , 1 , 21  )




// let y = prompt("Enter year");
// let d = new Date(y, 0,0,0);
// document.writeln(d);


// percentage = Math.floor(percentage * 100) / 100;

// let y = prompt("Enter year");
// let m = prompt("Enter month (1-12)");
// let d = prompt("Enter day");
// let hours = prompt("Enter hours");


// let date = new Date(y, m-1, d, hours, );
// document.writeln(date);


// let num = 10.1
// document.writeln(Math.round(num))
// document.writeln(Math.ceil(num))
// document.writeln(Math.trunc(num))
// document.writeln(Math.floor(num))

// let dice = Math.floor(Math.random()  * 7)
// if(dice == 0){
// document.writeln(Math.floor(Math.random()  * 7))
// }
// else{
//     document.writeln(dice)
// }

//  let a = prompt("enter total");
// let b = prompt("enter obtained");
// let percentage = (b / a) * 100;

// document.writeln(Math.floor(percentage+"%"));

// Original string
// let str = "   I love JavaScript Programming   ";

// console.log("Original String:", str);

// // 1. length
// console.log("Length:", str.length);

// // 2. trim
// let trimmedStr = str.trim();
// console.log("After trim:", trimmedStr);

// // 3. toUpperCase
// console.log("Uppercase:", trimmedStr.toUpperCase());

// // 4. toLowerCase
// console.log("Lowercase:", trimmedStr.toLowerCase());

// // 5. charAt
// console.log("Character at index 2:", trimmedStr.charAt(2));

// // 6. indexOf
// console.log("Index of 'JavaScript':", trimmedStr.indexOf("JavaScript"));

// // 7. slice
// console.log("Slice (7 to 17):", trimmedStr.slice(7, 17));

// // 8. substring
// console.log("Substring (0 to 6):", trimmedStr.substring(0, 6));

// // 9. replace
// let replacedStr = trimmedStr.replace("JavaScript", "JS");
// console.log("After replace:", replacedStr);

// // 10. includes
// console.log("Includes 'Programming':", trimmedStr.includes("Programming"));

// // 11. split
// let wordsArray = trimmedStr.split(" ");
// console



// let num = -200

// document.writeln(Math.sign(num))
// document.writeln(Math.abs(num))
// document.writeln(Math.pow(5,5))
// document.writeln(Math.sqrt(625))
// document.writeln(Math.min(12,-290 ,22, 90 ,-1000))
// document.writeln(Math.max(12,-290 ,22, 90 ,-1000))



// function sum(){ 
//     document.writeln('The message is Hellow world <br>')
// }
// sum()
// sum()
// sum()
// sum()
// sum()

// function sum (a,b ,c){
//     document.writeln(a+b)
// }
// sum(34, 32);


// let num1 =  prompt("first value")
// let num2 =  prompt("second value")
// function sum (){
//     document.writeln(num1+num2)
// }
// sum(num1,num2)


// let num1 = Number(prompt("Enter first value"));
// let num2 = Number(prompt("Enter second value"));

// function sum(a,b) {
//     document.writeln(a + b);
// }

// sum(num1,num2);


// function changeRed(){
//     document.getElementById('box').style.backgroundColor = 'red'
// }

// function setDefault(){
//     document.getElementById('box').style.backgroundColor = 'white'

// }


// function onbulb(){
//     document.getElementById('on').style.display = 'block'
//     document.getElementById('off').style.display = 'none'

// }

// function offbulb(){
//     document.getElementById('on').style.display = 'none'
//     document.getElementById('off').style.display = 'block'

// }

// function onRain() {
//     document.getElementById("bg").style.display = "block";
// }

// function offRain() {
//     document.getElementById("bg").style.display = "none";
// }



// function apply(){
//  let UserText =    document.getElementById('text').value
//  document.getElementById('box').textContent = UserText
//  document.getElementById('box').style.backgroundColor = UserText

// }


// function pageOpen(){
//      document.getElementById("btn3").style.display = "block";
//      document.getElementById("box").style.display = "block";
//     document.getElementById("btn2").style.display = "none";

// }
// function pageClose(){
//      document.getElementById("btn3").style.display = "none";
//      document.getElementById("box").style.display = "none";
//     document.getElementById("btn2").style.display = "block";

// }


// // object are used to store key value pairs 
// let stds = {
//     username : 'Harry',
//     L_name : 'Jass',
//     city : 'FSD'
// }
// console.log(stds)

// document.writeln('My name is ' + stds.username , ' <br> My Last Name is ' + stds.L_name , '<br> I live In ' , stds.city)


// for(i in stds){
//     document.writeln(i + " <b>: </b>" + stds[i] + "<br>")
// }

// let stds = {
//     std1: {
//         username: 'Harry',
//         L_name: 'Jass',
//         city: 'FSD'
//     },
//     std2: {
//         username: 'Peter',
//         L_name: 'Parker',
//         city: 'LHR'
//     }
// }

// document.writeln('My Name is' + stds.std2.username + " I live in " + stds.std2.city) 

// for(keys in stds){
//     document.writeln(keys + ":" + stds[keys])}
//     for(innerkeys in stds[keys]){
//         document.writeln(innerkeys +"<b> : </b>" + stds[keys][innerkeys]  + "<br>")
//     }
// } 
//objects are used kto store key value pairs

// let cars = {
//     car1:{
//     carname : 'mazda',
//     model : '2016',
//     city : 'fsd',},
//        car2:{
//     carname : 'mazda',
//     model : '2016',
//     city : 'fsd',}
// }
// document.writeln('this car is'+ cars.carname,'<br> the model is' + cars.model )
// for(key in cars){
//     document.writeln(key + " <b>: </b>" + cars[key] + "<br>"   )
// }
// document.writeln(cars.car1.carname)
// for(ko in cars){
//     document.writeln(ko + ":" + cars[ko])
//      for(innerkeys in cars[ko]){
//         document.writeln(innerkeys +"<b> : </b>" + cars[ko][innerkeys]  + "<br>")
// }}


// let num = [1,2,3,4,5,6,7,8,9,10]

// document.writeln(num[5])

// let cars = ['Honda' , 'Suzuki' , 'Toyota' , 'Hundai' , 'Nissan']
// let bikes = ['Duccati' , 'Kawasaki' , 'Honda 125']
// let newarr = cars.concat(bikes)
// document.writeln(newarr[6])

// cars[50] = 'Lexux'

// document.writeln(cars.length)
// document.writeln(cars.at(2))
// document.writeln(cars.join(" 😂 "))
// cars.push('lexus') 
// cars.pop() 
// cars.unshift('BMW') pehle
// cars.shift()

// document.writeln(Ar(ray.isArray(cars))
// delete cars[1]
// document.writeln(cars)
// document.writeln(cars.length)
// document.writeln(cars.at(3))
// cars.pop()
// cars.unshift()
// cars.shift('OOOO')



