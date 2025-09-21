const form = document.querySelector('form');

//if we try to get value before button clicked or before event submit then this usecase will give the empty value . 
// because user ke value enter karne or submit karne se pehle hi jese hi page server par load hoga wese hi isme values aa jayengi 
// or isme user ne koi value nhi di hogi toh empty value fill ho jayegi jis wajah se desired output nhi mil payega.
//isiliye iss height or weight ko hum event submit hone ke baad lenge ........
//const height = parseInt(document.querySelector('#heigth').value);

form.addEventListener('submit',function(e){

    e.preventDefault();


const height = parseInt(document.querySelector('#height').value);
const weight = parseInt(document.querySelector('#weight').value);
const result = document.querySelector('#result');
const bmiCal = document.querySelector('#bmiCal');

if(height ===''|| height < 0 || isNaN(height)){
    result.innerHTML = `Please give a valid height ${height}`;
}

else if(weight ===''|| weight < 0 || isNaN(weight)){
     result.innerHTML = `Please give a valid weight ${weight}`;
}

else{
    const bmi = (weight/(height*height/10000)).toFixed(2);

    result.innerHTML = `<span>BMI of your body is ${bmi}</span>`;

    if(bmi < 18.6){
        bmiCal.innerHTML = `<span>Your BMI is Under Weight.</span>`;
    }
    else if(bmi > 18.6 && bmi < 24.9){
        bmiCal.innerHTML = `<span>Congrats!!! Your BMI is in Normal Range.</span>`;
    }
    else if(bmi > 24.9){
         bmiCal.innerHTML = `<span>Your BMI is Over Weight.</span>`;
    }
}

});