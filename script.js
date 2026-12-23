// console.log("hello");
/*
for loops
used to iterate  given number of times

for(initialization;condition;increment/decrement){
 code


}
*/
// 4 inclusive use <=

/* for(let i = 0; i<=4; i++){
     console.log(i);
 }*/



//for ..of
//used with iterables like arrays or strings

// const fruits = ["apples","mangoes","bananas","oranges"];
// for(let fruit of fruits){
//     console.log(fruit);
// }


const fruits = ["apples","mangoes","bananas","oranges"];

for(let i = 0; i<fruits.length; i++){
    console.log(fruits[i]);

}
// the above access the length of the fruits array which is 4 ,,we dont put = to sign as index start from zero meaning it reaches 3 and not 4,,the i we use it as index to retrive the array contents