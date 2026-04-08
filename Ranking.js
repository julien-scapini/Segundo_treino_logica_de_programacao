let username = "John Doe";
console.log("ola "+getfirstname(username));
function getfirstname(name){
    let fistname = name.split(" ")[1];
    return fistname;
}
