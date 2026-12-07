// 1.

// async function myLogic(){
//     await new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Print my data");
//             resolve();
//         },1000);
//     })
// }

// console.log("A");
// await myLogic();
// console.log("B");


// 2.

// const datas = [
//     {name:'Abhinav', profession:'software engineer'},
//     {name:'Anuj', profession:'software engineer'}
// ];

// function getDatas(){
//     setTimeout(()=>{
//         let output="";
//         datas.forEach((data,index)=>{
//             output+= `<li>${data.name}</li>`
//         })
//         document.body.innerHTML=output
//     },1000)
// }

// function createData(newData){
//    return new Promise((resolve,reject)=>{
//        setTimeout(()=>{
//             datas.push(newData)
//             resolve();
//         },2000)
//    })
// }
// // createData({name:'vivek',profession:'software engineer'}).then(getDatas);


// //async & await

// async function start(){
//     await createData({name:'vivek',profession:'software engineer'});
//     getDatas();
// }

// start();


//flater array


//shallow and deep copy
// const user = {
//     name:'abhinav',
//     address:{
//         city:"Delhi"
//     }
// }
// //shallow copy
// const copyUser = {...user}
// copyUser.address.city="mumbai"

// // console.log(copyUser.address.city);

// //deep copy
// const deepCopy = JSON.parse(JSON.stringify(user));

// deepCopy.address.city="banglore";

// console.log(user.address.city);

// console.log(deepCopy.address.city);


//object freez and object seal

// const user = {
//     name:"Abhinav",
//     age:30
// }

// Object.freeze(user);
//so once we freeze the object we can not add,modify,delete

// user.name="Ahmed"

// console.log(user.name);

// Object.seal(user);
// // once we seal the object we can not add , delete but can modify

// user.name="mohhamad";

// console.log(user.name);

// Data types in js

// primtive data types 
// string
// Number
// Boolean
// BigInt
// null
// undefined

// //non preemtive data types

// Object
// Array

//Event Loop

// async function myLogic(){
//     await new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("Print my data!");
//             resolve();
//         },1000)
//     })
// }

// console.log("A");
// await myLogic();
// console.log("B");

// debouncing vs throtling

function debounce(fn,delay){
    let timer;

    return (...args) => {
        timer = setTimeout(() => fn(...args),delay)
    }
}


