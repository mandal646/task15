//maximum number in the array
let maximum = function(){
let arr = [10,20,30,40,50,60];
let max;
max = arr[0]
for(let i=0; i<arr.length; i++){
    if(arr[i]>max){
        max  = arr[i];
    }
}

console.log("maximum number in the array is:",max);
}
console.log(maximum());



// sum of all the elements in the array
let sum = function(){
let arr1 = [10,15,20,30,45,90];
let sum = 0;
for(let i=0; i<arr1.length; i++){
    sum = sum + arr1[i];
}
console.log("sum of all the elements in the array is:",sum);

}
console.log(sum());


// count the number of odd numbers in the array
let oddnum = function(){
let arr2 = [1,3,4,5,6,8,10];
let count = 0;
for(let i=0; i<arr2.length; i++){
    if(arr2[i]%2!=0){
        count = count + 1;
    }
}
console.log("number of odd numbers in the array is:",count);
}
console.log(oddnum());
