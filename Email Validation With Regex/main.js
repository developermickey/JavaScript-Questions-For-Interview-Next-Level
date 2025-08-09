
// function fun(task){
//     return new Promise((resolve, reject) => {
//         if(task){
//             resolve("Task Complteted");
//         }else{
//             reject("Not Completed");
//         }
//     })
// }   


// let onResolved = (res) => {
//     console.log(res);
// }

// let onRejected = (err) => {
//     console.log(err);
// }



// fun(true).then(onResolved).catch(onRejected);
// let num = 0;


// let inter = setInterval(fun, 1000);


// function fun(){
    
//     let date = new Date().toLocaleTimeString();
//     console.log(date)
 
// }

// setTimeout(() => {
//     clearInterval(inter);
// },2000)



const emailRegex = /^[a-zA-Z._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


function validate(email){
    return emailRegex.test(email);
}


const email = "john@gmail.com"


console.log(validate(email))