function greet(name:string, age?:number) {
    if (age !== undefined) {
        console.log('Hello '+ name + ', your age is ' + age);
    } else {
        console.log('Hello ' + name);
    }
}

greet('Alice', 30); 
greet('Bob'); 

