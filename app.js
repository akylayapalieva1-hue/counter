// // Создай переменную name. Выведи её длину с помощью метода строки.
// let string = "Hello world"
// console.log(string.length);

// // Дана строка "Hello World". Сделай её полностью в верхнем регистре.
// console.log(string.toUpperCase());

// // Дана строка "JavaScript". Сделай её полностью в нижнем регистре.
// console.log(string.toLowerCase());

// // Дана строка "Hello JavaScript". Проверь, содержит ли она слово "Java".
// let sdf = "Hello JavaScript"
// console.log(sdf.includes("Java"));

// // Дана строка "Programming". Выведи первые 4 символа.
// let fgh = "Programming"
// console.log(fgh.slice(0,4));

// // Дана строка "Programming". Выведи последние 3 символа.
// console.log(fgh.substr(8, 10));

// // Дана строка "Hello World". Замени "World" на "JS".
// let ty = "Hello World"
// console.log(ty.replace("World", "JS"));

// // Дана строка " apple ". Убери пробелы в начале и в конце.
// let hj = " apple "
// console.log(hj.trim());

// // Дана строка "banana,apple,orange". Раздели её на массив.
// let dr = "banana,apple,orange"
// console.log(dr.split(","));



// // Дана строка "JavaScript". Проверь, начинается ли она с "Java".
// let q= "JavaScript"
// console.log(q.includes("Java"));

// // Дано число 7.8. Округли его вниз.
// let num = 7.8
// console.log(Math.floor(num));

// // Дано число 7.2. Округли его вверх.
// let gh = 7.2
// console.log(Math.ceil(gh));

// // Дано число 7.5. Округли его по правилам математики.
// let m= 7.5
// console.log(Math.round(m));

// // Дано число 25. Найди квадратный корень.
// let y = 25 
// console.log(Math.sqrt(y));

// // Дано число -12. Найди его модуль.
// let l = -12
// console.log(Math.abs(l));

// // Дано число 10.5678. Оставь 2 знака после запятой.
// let i = 10.5678
// console.log(i.toFixed(2));


// // Даны числа 5 и 9. Найди максимальное.
// let g = 5 
// let t = 9
// console.log(Math.max (g,t));

// // Даны числа 5 и 9. Найди минимальное.
// console.log(Math.min(g , t));

// // Сгенерируй случайное число от 1 до 10.
// console.log(Math.random()* 10);

// // Преобразуй строку "123" в число.
// let r=  "123"
// console.log(r.toNum());

// // Создай переменную age. Если age > 18 && age < 30, выведи "Подходит".
// let age = 18
// if  (age > 18 && age < 30 ){
//    console.log( "подходит");
// } else {
//     console.log( "не подходит");
    
// } 
// // Проверь: если age < 18  age > 60, вывести "Не подходит".
// if (age < 18 && age > 60){
//     console.log("Не подходит");
    
// }else {
//     console.log("подходит");
    
// }
// // Есть переменные login и password. Если обе заполнены (&&), вывести "Доступ разрешен".
// let login = "login"
// let password = "password"

// // Если username  email существует — вывести "Пользователь найден".
// let kl = "username && email"
// if (
//     "username && email"
// ){
//     console.log( "Пользователь найден");
    
// } else{
//     console.log("Пользователь не нацден");
    
// }
// // Есть переменная score.
// let score = 80
// // Если score >= 90 && score <= 100 → "Отлично".
// if (score >= 90 && score <= 100 ){
//     console.log("Отлично");  
// }else {
//     console.log("плохо");
    
// }
// // Если temperature < 0  temperature > 30, вывести "Некомфортная температура".
// let temperature = 36
// if (
//     temperature < 0 || temperature > 30
// ){
//     console.log("Некомфортная температура");
    
// } else {
//     console.log("НЕ очень");
    
// }
// // Если isAdmin && isLoggedIn, вывести "Доступ к панели администратора". 
// let isAdmin = "isAdmin"
// let isLoggedIn = "isLoggedIn"
// if (
//      isAdmin && isLoggedIn
// ){
//     console.log("Доступ к панели администратора");
    
// }
// else {
//     console.log(" Нет доступа");
    
// }
// // Если name === "Alex"  name === "John", вывести "Привет пользователь".
// let name = "Alex" 
// if (name === "Alex"|| name === "John" ){
//     console.log("Привет пользователь");
    
// }else {
//     console.log("...");
    
// }

// // Если number > 0 && number % 2 === 0, вывести "Положительное четное число".
// let number = 8 
// if ( number > 0 && number % 2 === 0){
//     console.log("Положительное четное число");
    
// }else {
//     console.log("не четное число");
    
// }
// // Если age >= 18 && hasPassport, вывести "Можно путешествовать".
//  let HerAge = 19 &&  "hasPassport"
//  if (
//     HerAge => 18 && "hasPassport"
//  ) {
//     console.log( "Можно путешествовать");
    
//  }else {
//     console.log("нельзя путешествовать");
    
//}


// let btn = document.querySelector("button")
// // querySelector ".button".btn - призывать с помощью класса, призавать с помощью тега , 
// // querySelector "#button" #btn - призывать с помошью id 
// btn.addEventListener("click",function(){
//     console.log("кнопка нажата");
    
// })
// let klick = document.querySelector("#klick")
// klick.innerText= ("click")

// let title = document.querySelector("#title")
// title.innerText= ("think")

// title.classList.add("tyu")
// let edef=document.querySelector(".tyu")
// edef.innerText= ("fghj")

// title.classList.remove("tyu")
// let edef=document.querySelector(".tyu")
// edef.innerText= ("dfgh")


// let nuum = 0 
// let btn = document.querySelector("button")
// let fg = document.querySelector("#rty")

// btn.addEventListener("click",function(){
 
//     nuum = nuum + 1
//     fg.innerText = nuum
// })


//  let number = 0
// let us = document.querySelector("#minus");
// let plus = document.querySelector("#plus");
// let num = document.querySelector("#rty");

// plus.addEventListener("click",function(){
//     number = number + 1
//     num.innerText = (number)
// })

// us.addEventListener("click",function(){
//     number = number - 1
//     num.innerText = (number)
// })

    
// console.log(1);
// setTimeout (function()  {
//     console.log(2);
    
// })
// console.log(3);

 
//  promise-  делится на 3 
// pending (ожидание)
// fulfilled (успех)
// rejected (ошибка)

// let promise = newPromise((resolve, reject) => {

//   let success = true;

//   if (success) {
//     resolve("Успех");
//   } else {
//     reject("Ошибка");
//   }

// });  


// async function loadData() {

//   let data = await fetch("https://api.example.com");

//   console.log(data);

// }


// async function loadData(){
//     let name = await fetch ("https://jsonplaceholder.typicode.com/users")
//     let users = await  name.json()  ;

//    users.array.forEach(element => {
//       console.log(user.name);
//    });
    
// }
// getUsers();
// function calc(a, b, op){
//     if(op ==="+"){
//         return a + b;
//     }
//     if(op ==="-"){
//         return a - b;
//     }
//     if(op ==="*"){
//         return a * b;
//     }
//     if(op ==="/"){
//         return a / b;
//     }
// };
// console.log(4, 5,"*");




// async function loadData(){
//     let name= await fetch("https://jsonplaceholder.typicode.com/posts")
//     let post = await name.json();
//     post.array.forEach(element => {
//         console.log(post);
        
//     });
// }
//  loadData()

async function getUsers() {

    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
  
    let users = await response.json();
     users = users.filter(users => users.id % 2 === 1)
     console.log(users);
     
    users.forEach(user => {
      console.log(user);
    });
  
  }
  
  getUsers();

  // let sumFlowers = flowers.filter (flower => flower.season === "Summer"  )