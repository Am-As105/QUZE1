


const  amount = document.getElementById("amount");

const salary = document.getElementById("salary");

const  duruction = document.getElementById("duruction");

const  button = document.getElementById("calc");


const  result = document.getElementById("result");


button.onclick = function (){


    let faida;
    

    const   DR = duruction.value;

    if (DR  <= 12){

        faida = 0.03; 
    }
     if (DR  >= 13 &&  DR <= 36){

        faida = 0.05;

        
    }
    if (DR > 36 ){
        faida = 0.07;
        
    }
   let total =  salary.value * (1+ faida);


   let men = total / DR;

   if (men > 0.4) {
    result.textContent = "Refusé : mensualité trop élevée (X MAD"
    
   }
   else{
    let  place = document.createElement("div");
    place.className = "1";
    place.textContent = "salary = " + salary.value;

    let  place2 = document.createElement("div");
    place2.className = "2";
    place2.textContent = " loan amount = " + amount.value;
    

    let  plac3 = document.createElement("div");
    plac3.className = "3";
    plac3.textContent = "    month =" + duruction.value;




    result.appendChild(place);
    result.appendChild(place2);
    result.appendChild(plac3);
    
    


   }

    
    

    
    


    

    




    

    
    







    
}