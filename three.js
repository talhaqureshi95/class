// MAKING A MARKSHEET!
let Maths = parseInt(prompt("Enter Your Math Number"));
let Pst = parseInt(prompt("Enter Your Pst Number"));
let Comp = parseInt(prompt("Enter Your Comp Number"));
let Urdu = parseInt(prompt("Enter Your Urdu Number"));
let Eng = parseInt(prompt("Enter Your Eng Number"));

let obtainedMarks = Maths + Pst + Comp + Urdu + Eng;
console.log(obtainedMarks);
let totalMarks = 500;
let per = obtainedMarks / totalMarks * 100;
console.log("The userPercentage is : " , per , "%");

if(per >= 90 && per <= 100){
    console.log("Your Grade is A+1😁")
}
else if(per >=80 && per <= 90){
    console.log("Your Grade is A+😀")
}
else if(per >=70 && per <= 80){
    console.log("Your Grade is A🙂")
}
else if(per >=60 && per <= 70){
    console.log("Your Grade is B😉")
}
else if(per >=50 && per <= 60){
    console.log("Your Grade is C😟")
}
else if(per >=40 && per <= 50){
    console.log("Your Grade is D😢")
}
else if(per >=33 && per <= 40){
    console.log("Your Grade is Pass☹")
}
else if(per <=32){
    console.log("Your Grade is Fail😭")
}
else{
    console.log("INVALID NUMBER 😔")
}


