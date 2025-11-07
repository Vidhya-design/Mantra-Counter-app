let countEl= document.getElementById("count-el");
let saveEl=document.getElementById("save-el");
let count = 0;

//console.log(saveEl);  to check whether saveEl is saved or not

function increment(){
    count += 1
    countEl.textContent = count;
    console.log(count)
}


function Save(){
    let Countes = count + " - "
    saveEl.textContent += Countes;
    console.log(Countes)
    countEl.textContent=0;
    count=0;
}