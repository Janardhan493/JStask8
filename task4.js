// TASK 4: TRAFFIC FINE SYSTEM

console.log("\n---  Traffic Fine System ---");

function processTrafficSignal(lightColor,violateRule =false){
    let action =" ";
    let fine=0;

    //requirments
    switch(lightColor.toLowerCase()){
        case   `Red`:
            action="Stop!";
            fine=violateRule ? 1000 :0;
            break;
            case`yellow`:
            action=`Slow down and prepare to stop.`;
            fine=violateRule ? 500: 0 ;
            fine=0;
            break;
            default:
                action="Invalid signal color";
    }
    return{action,fine:`${fine}`};

}

console.log("Red Light Violation:",processTrafficSignal("red",true));
console.log("Green Light Normal:",processTrafficSignal("green",false));