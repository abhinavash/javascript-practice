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

const datas = [
    {name:'Abhinav', profession:'software engineer'},
    {name:'Anuj', profession:'software engineer'}
];

function getDatas(){
    setTimeout(()=>{
        let output="";
        datas.forEach((data,index)=>{
            output+= `<li>${data.name}</li>`
        })
        document.body.innerHTML=output
    },1000)
}

function createData(newData){
   return new Promise((resolve,reject)=>{
       setTimeout(()=>{
            datas.push(newData)
            resolve();
        },2000)
   })
}
// createData({name:'vivek',profession:'software engineer'}).then(getDatas);


//async & await

async function start(){
    await createData({name:'vivek',profession:'software engineer'});
    getDatas();
}

start();

