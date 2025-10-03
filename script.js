//If Statment
let number = 10;
if (number > 0) {
    console.log ("The number is Positive");//this would print positive
} else if (number < 0) {
    console.log ("The number is negative");//this will print negative
} else {
    console.log ("The number is 0");//this will print negative
}

//Switch Statment  
var day = '6'; //this will make the code stop at friday. 

switch (day) {
    case '1':
        console.log('Sunday');
        break;
    case '2':
        console.log('Monday');
        break;
    case '3':
        console.log('Tuesday');
        break;
    case '4':
        console.log('Wednesday');
        break;
    case '5':
        console.log('Thursday');
        break;
    case '6':
        console.log('Friday'); //code will stop running here
        break;
    case '7':
        console.log('Saturday');
        break;
    default:
        console.log("Please enter a number from 1 tp 7")
    }

    //For Loop
    for (let i = 1; i <= 5; i++) {
    console.log(i)// Print i
}
    //while loop
    var no = 1;
    while (no <= 5){
        console.log(no);
        no++;//this makes sure the code does not run infinity time and actually stop at 5
    }

    //Do While Loop
    var p =1;
    do {
        console.log(p);
        p++;
    } while (p <=5);

    //control flow with break 
     for (let y = 1; y <= 5; y++) {
    if (y === 3) //this statment will make it stop at 3 
    {
        break; //it will stop at 3
    }
        console.log(y)// Print y
     }

     //control flow with continue
     for (let x = 1; x <= 5; x++) {
    if (x === 3) //this statment will make it stop at 3 
    {
        continue; //this will skip 3 and continue on
    }
        console.log(x)// Print x
     }

     //scope and context
     let global = "Let's get to work individually";
 
function workExample() {
    let localVar = "Hey there, let's work together";

    if (global == localVar) {
        console.log("Sorry, that's not possible");
    } else {
        console.log("Work as you like!")
    }
}
workExample()

if (global){
    console.log("Sorry, this won't work")
}