                //------------------------------MATH METHODS-------------------------------------
//MATH METHODS
/**Math.random()
 * Math.ceil() - round up
 * Math.floor() -round down
 * Math.round() -roundoff
 * Math.pow(num,x)
 * Math.abs()
 * Math.sqrt()
 * Math.cbrt()
 */
/**Math.random
 * generates 0-1(exclusive)
 * specified eg 1-5;
 * Math.floor(Math.random()*(max-min+1))+min;
 * 
 * y 5 ,,, 5 choicess 
 */
// console.log(Math.floor(Math.random()*(5-1+1))+1);


//-----------GENERATING RANDOMWORDS----------------
/** option 1:array method
 * rock paper scissors
 */
// const choices = ["rock","paper","scissors"];
// //Math.floor(Math.random()*choices.length) - gives the index 0,1,2
// const computersChoice = choices[Math.floor(Math.random()*choices.length)];
// console.log(computersChoice);
/**option 2 :switch method */

// const num = Math.floor(Math.random()*(3-1+1))+1;
// let choice;
// switch (num){
//     case 1:
//         choice = "paper";
//         break;
//     case 2:
//         choice = "scissors";
//         break;
//     case 3:
//         choice = "rock";
//         break;
// }
// console.log(choice);
// console.log("hello");


                    //-------------------------------FOR LOOPS--------------------------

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


//---------for..of----------
//for ..of
//used with iterables like arrays or strings

// const fruits = ["apples","mangoes","bananas","oranges"];
// for(let fruit of fruits){
//     console.log(fruit);
// }


// const fruits = ["apples","mangoes","bananas","oranges"];

// for(let i = 0; i<fruits.length; i++){
//     console.log(fruits[i]);

// }
// the above access the length of the fruits array which is 4 ,,we dont put = to sign as index start from zero meaning it reaches 3 and not 4,,the i we use it as index to retrive the array contents




// const person = {
//     name:"karachu",
//     age:18,
//     city:"Thika",
//     class:"pp1",
//     contact:[
//        {type:"home", street:"Thika", tel:"098737788"},
//        {type:"work", street:"Nairobi", tel:"9303033333"}
//     ]

// }
                            //--------------------------ITERATING OBJECTS---------------------------------
/**
 *              ----for....in-----
 * used to iterate objects
 */
// TO GET KEYS4
/*for(const prop in person){
    console.log(prop);
}
OUTPUT: 
name
age
city
class
contact*/

//  TO  GET THE VALUES
/*for(const key in person){
    console.log(person[key]);
}
console.log(key);

output:
karachu
18
Thika
pp1
[
  { type: 'home', street: 'Thika', tel: '098737788' },
  { type: 'work', street: 'Nairobi', tel: '9303033333' }
]
*/

// using for...of and Object.values();

/*for(const value of Object.values(person)){
    console.log(value);
}

output :
karachu
18
Thika
pp1
[
  { type: 'home', street: 'Thika', tel: '098737788' },
  { type: 'work', street: 'Nairobi', tel: '9303033333' }
]
*/


// -----Objects.values(x) and .forEach()-------
/*Object.values(person).forEach(value => {
    console.log(value);
})
output:
karachu
18
Thika
pp1
[
  { type: 'home', street: 'Thika', tel: '098737788' },
  { type: 'work', street: 'Nairobi', tel: '9303033333' }
]
*/
//-----using Object.entries() to get key and values---------

/*Object.entries(person).forEach(entry => {
    console.log(entry);
})

output:
[ 'name', 'karachu' ]
[ 'age', 18 ]
[ 'city', 'Thika' ]
[ 'class', 'pp1' ]
[
  'contact',
  [
    { type: 'home', street: 'Thika', tel: '098737788' },
    { type: 'work', street: 'Nairobi', tel: '9303033333' }
  ]
]
  */


 /*
 for(entry of Object.entries(person)){
    console.log(entry);
 }
    this give same result as above
*/

// ---------------------------------------.findIndex()-------------------------------------

/** .findIndex()
 *  .findIndex(item => item.x ==== "y");
 * person.contact.findIndex(x=> x.type === "home") - returns the index of
       {type:"home", street:"Thika", tel:"098737788"}, which is 0
       console.log(person.contact[person.contact.findIndex(item=> item.type === "work")]); -  logs the  item at 0 index of the array
 * 
 */ 
// console.log(person.contact[person.contact.findIndex(item=> item.type === "work")].type) - logs work


// -------------------------------------------JSON-------------------------------------
/**
 * WORKING WIH JSON
 * JSON.stringify() - JavascriptObject to JSON string
 * JSON.parse() - JSON string to JO;
 * 
 *  can take three parameter 2 optional - replacer  and spacer
 * JSON.stringify(variable, replacer, spacer)
 */

/*const json = JSON.stringify(person);


 * console.log(json);
 * {"name":"karachu","age":18,"city":"Thika","class":"pp1","contact":[{"type":"home","street":"Thika","tel":"098737788"},{"type":"work","street":"Nairobi","tel":"9303033333"}]}

*/
/* adding a replacer
const json = JSON.stringify(person, ["name","age","city","class"]);
console.log(json)
{"name":"karachu","age":18,"city":"Thika","class":"pp1"}
*/


/*
            ----adding a  spacer -----
const json = JSON.stringify(person,["name","age","class"],2);
console.log(json);
{
  "name": "karachu",
  "age": 18,
  "class": "pp1"
}
*/
/*const json = JSON.stringify(person,["name","age","class"],2);

const javascriptObj = JSON.parse(json);
console.log(javascriptObj);

{ name: 'karachu', age: 18, class: 'pp1' }*/
