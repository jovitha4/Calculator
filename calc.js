let calc=document.getElementById("info")

function check(input){
    calc.value+=input

}

function clearall(){
    calc.value=" "
}

function calculate(){
    try{
        calc.value=eval(calc.value)
    }
    catch(error){
        calc.value="ERROR"
    }
}
