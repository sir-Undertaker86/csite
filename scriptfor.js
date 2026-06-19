let fir = document.getElementsByClassName("one");
let sec = document.getElementsByClassName("two");
let third = document.getElementsByClassName("three");

function pierwCyt() {
    
    for (let elem of fir) {
        elem.style.display = "none";
    }
  
    for (let elem of sec) {
        elem.style.display = "block";
    }
}

function drugiCyt() {
   
    for (let elem of sec) {
        elem.style.display = "none";
    }
 
    for (let elem of third) {
        elem.style.display = "block";
    }
}

function trzCyt() {
   
    for (let elem of third) {
        elem.style.display = "none";
    }
    
    for (let elem of fir) {
        elem.style.display = "block";
    }
}