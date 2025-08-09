// reverseOdd("Apple"); elppA


function reverseOdd(str){
    function reverseString(str){
        return str.split("").reverse().join("");
    }

    const words = str.split(" ");

    for(let i = 0; i< words.length; i++){
        if(words[i].length%2 !== 0){
            words[i] = reverseString(words[i]);
        }   
    }
    return words.join(" ");
}






console.log(reverseOdd("One Two Four"));