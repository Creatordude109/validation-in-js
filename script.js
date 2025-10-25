function clearScreen(){
    document.getElementById("result").value = "";``
}
function setScreenValue(value){
    document.getElementById("result").value = value;
}
function calculateResult(){
    const resultElement = document.getElementById("result");
    const expresion=resultElement.value.trim();
    if(expresion===""){
        resultElement.value="Please enter a valid expression";
        return;
    }
    
}