function bmiCalculator (weight, height) {
    var height = Math.pow(height, 2);
    var bmi = weight/height;
    var message1 ="Your BMI is "+bmi + ", so you are underweight.";
    var message2 = "Your BMI is "+ bmi +", so you have a normal weight.";
    var message3 = "Your BMI is "+bmi+", so you are overweight.";
    
    
    if(bmi<18.5){
        return message1;
        
    }if (bmi>=18.5 && bmi<=24.9){
        return message2;
        
    }if (bmi>24.9){
        return message3;
}
}