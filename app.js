// OBJECT
let obj = {
    // KEY   &  //value
    "name"  : "Faraz",
    "age"   : 20,
    "course" : "HTML",
    Profile : {
        "car" : "GTR",
        emp : ["ahmed" , "ali" , "shayan" , "haroon"],
        sweets : {
            "name" : "jelly"
        }    
    }
} 
obj["name"] = "Harry Potter";
console.log(obj)

// FIRST METHOD
console.log(obj["name"]);
console.log(obj["course"]);

// SECOND METHOD
console.log(obj.age);
console.log(obj.name)

// TASK
console.log(obj.Profile.emp);
console.log(obj.Profile.sweets);