let display = document.getElementById("display");

function clicked(ele){
    display.value += ele;
}

function resultall(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value="error";
    }
}


document.addEventListener("keydown",()=>{
    if(event.key === "Enter")
        resultall();
})

function clearall(){
    display.value="";
}