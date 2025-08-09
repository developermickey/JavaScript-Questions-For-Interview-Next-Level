const nums = [20,30,40,50];



function doubleArr(nums){
    return nums.map((num) => {
        return num * 2;
    })
}



console.log(doubleArr(nums))