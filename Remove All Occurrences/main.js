function removeElementFromArray(arr, target){

    return arr.filter((item) => item !== target);

}

let arr = [10,10,10,20,10,30,10,40];
let target = 40;


let ans = removeElementFromArray(arr, target);

console.log(ans)