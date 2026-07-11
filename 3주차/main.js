let target = document.querySelector("#dynamic");
const changeBtn = document.querySelector("#change-btn"); 
let typingTimeout; 

function randomString(){
    let stringArr = ["Learn to HTML", "Learn to Css",
    "Learn to Javascript", "Learn to Python", "Learn to Ruby"]
    let selectString = stringArr[Math.floor(Math.random() * stringArr.length)];
    let selectStringArr = selectString.split("");

    return selectStringArr;
}

function resetTyping(){
    target.textContent = "";
    dynamic(randomString());
}

function dynamic(randomArr){
    if(randomArr.length > 0){
        target.textContent += randomArr.shift();
        typingTimeout = setTimeout(function(){
            dynamic(randomArr);
        }, 80);
    }else{
        typingTimeout = setTimeout(resetTyping, 3000);
    }
}

dynamic(randomString());

changeBtn.addEventListener("click", () => {
    clearTimeout(typingTimeout);
    resetTyping();
});

function blink(){
    target.classList.toggle("active");
}
setInterval(blink, 500);