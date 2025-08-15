let wt = document.getElementById("weight");
let ht = document.getElementById("height");
let result1 = document.getElementById("result1");
let result2 = document.getElementById("result2");


function myBmi(){
    if(wt.value == "" || ht.value == ""){
        console.log("you have not entered a valid input");
        

    }

    else if(wt.value >= 150 || wt.value < 20 || ht.value >= 220 || ht.value <=40){
        console.log("you have entered a valid input");

    }

    else(){
        let bmi = wt.value /((ht.value/100)*(ht.value/100));
    }
    let bmi = wt.value /((ht.value/100)*(ht.value/100));
    console.log(wt.value);
    console.log(ht);
    console.log(bmi);

}