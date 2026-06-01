let height=document.querySelector("#height")
let weight=document.querySelector("#weight")

//Metric Formula: \(\text{BMI} = \frac{\text{weight (kg)}}{\text{height (m)}^2}\)

let button=document.querySelector("#calculate")
const bmiValue = document.querySelector("#bmi-value");
const bmiCategory = document.querySelector("#bmi-category");


button.addEventListener("click",()=>{
     const h=Number(height.value)
     const w=Number(weight.value)
     const hinmtr=h/100;

     if(h<=0 || w<=0)
     {
        bmiValue.textContent="Invalid inputs";
        bmiCategory.textContent="__"
        return;
     }

     const bmi=w/(hinmtr*hinmtr);

     bmiValue.textContent=bmi.toFixed(2);
      if (bmi < 18.5) {
        bmiCategory.textContent = "Underweight";
    } else if (bmi < 25) {
        bmiCategory.textContent = "Normal Weight";
    } else if (bmi < 30) {
        bmiCategory.textContent = "Overweight";
    } else {
        bmiCategory.textContent = "Obese";
    }
    
})