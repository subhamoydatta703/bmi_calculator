let ht = document.querySelector("#ht");
let wt = document.querySelector("#wt");

let cal =document.querySelector(".cal")
let reset =document.querySelector(".reset")

let h_3 = document.querySelector('h3')

let bmi='';
function bmiCal(){

    let weight = Number(wt.value);
    let height = Number(ht.value);
    let htCM = (height/100)**2;
    bmi = weight/htCM;
    let bmi_real = bmi.toFixed(2);
    h_3.innerText=`Your BMI is: ${bmi_real}`;

}

cal.addEventListener("click",bmiCal)

reset.addEventListener("click", ()=>{
    if(bmi!==''){
        bmi ='';
    }

    h_3.innerText='';
    ht.value='';
    wt.value='';
})