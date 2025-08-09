let arr = [1,2,3,4,5];


function sum(arr){
    return arr.reduce((acc, cur) => {
       return acc + cur;
    }, 0)
}


console.log(sum(arr));