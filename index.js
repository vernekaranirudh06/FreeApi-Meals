import {getResData,getMeals} from './api.js'





const mealsContainer= document.getElementById("meal-container");



window.addEventListener('load',async ()=>{
    const meals= await getMeals();
    if(!meals ){
        console.log( "Meals not fetched");
        throw new Error("Meals not fetched")
    }
    meals.forEach(m=>{
        // Create an card for meals and inject

        const mealName = m["strMeal"];
        const category = m["strCategory"];
        const location = m["strArea"];
        const thumbnail = m["strMealThumb"];
        const instructions  = m["strInstructions"].split("\r\n"); // array of instructions 
        // const tags  = m["strTags"].split(","); // array of tags
        const youtubelink= m["strYoutube"]
        const id= m['id'];


        // ingredients
        const ingredients=[];
        for(let i=1;i<=20;i++){
            const ing= m[`strIngredient${i}`];
            const quantity= m[`strMeasure${i}`];

            ingredients.push({
                ing,
                quantity
            })
        }




        const outerDiv= document.createElement('div');
        outerDiv.id=id;
        outerDiv.className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl"

        // Header div
        const headerDiv= document.createElement('div');
        headerDiv.className="flex justify-between items-center mb-4";
        outerDiv.appendChild(headerDiv);
        
        
        const div2= document.createElement('div');
        div2.className="grid grid-cols-1 md:grid-cols-2 gap-6";
        outerDiv.appendChild(div2);



        // INIDE Header div
        const headerH2= document.createElement('h2');
        headerH2.className="text-2xl font-bold";
        headerH2.innerText=mealName
        headerDiv.appendChild(headerH2);
        
        const headerInsideDiv= document.createElement('div');
        headerInsideDiv.className="flex gap-2";
        headerDiv.appendChild(headerInsideDiv);

        const headerInsideDiv_span1= document.createElement('span');
        headerInsideDiv_span1.className="bg-indigo-600 px-2 py-1 text-xs rounded";
        headerInsideDiv_span1.innerText=category;
        headerInsideDiv.appendChild(headerInsideDiv_span1);
        
        
        const headerInsideDiv_span2= document.createElement('span');
        headerInsideDiv_span2.className="bg-emerald-600 px-2 py-1 text-xs rounded";
        headerInsideDiv_span2.innerText=location;
        headerInsideDiv.appendChild(headerInsideDiv_span2);
        

        // INside fotter Div ie div2 

        const leftDiv= document.createElement('div');
        leftDiv.className="flex flex-col gap-4";
        div2.appendChild(leftDiv);

        //Inside leftdiv
        const img= document.createElement('img');
        img.className="w-full h-56 object-cover rounded-xl"
        img.src=thumbnail;
        leftDiv.appendChild(img);
        
        const leftDiv_insideDiv= document.createElement('div');
        leftDiv_insideDiv.className="";
        leftDiv.appendChild(leftDiv_insideDiv);

        const leftDiv_insideDiv_h3= document.createElement('h3');
        leftDiv_insideDiv_h3.className="font-semibold mb-2";
        leftDiv_insideDiv_h3.innerText='Ingredients';
        leftDiv_insideDiv.appendChild(leftDiv_insideDiv_h3);
        
        // List of ingredients
        const ulList= document.createElement('ul');
        ulList.className="text-sm text-slate-300 space-y-1";
        
        //Add lists dynamically
        ingredients.forEach((i,idx)=>{
            const li= document.createElement('li');
            li.id=idx;
            li.innerText=`Ingredient ${idx+1} : ${i.ing}  | quantity - ${i.quantity}`;
            ulList.appendChild(li);
        })
        
        leftDiv_insideDiv.appendChild(ulList);

        // RIGHT DIV

        const rightDiv=document.createElement('div');
        div2.appendChild(rightDiv);
        
        //Inside this div
        const rightDiv_h3= document.createElement('h3');
        rightDiv_h3.className= "font-semibold mb-2";
        rightDiv_h3.innerText="Steps";
        rightDiv.appendChild(rightDiv_h3);
        
        const rightDiv_div= document.createElement('div');
        rightDiv_div.className="text-sm text-slate-300 space-y-2 max-h-80 overflow-y-auto pr-2";
        rightDiv.appendChild(rightDiv_div);


        //Add lists dynamically
        instructions.forEach((ins,idx)=>{
            const p= document.createElement('p');
            p.id=idx;
            p.innerText=`Step ${idx+1} : ${ins}`;
            rightDiv_div.appendChild(p);
        })










        mealsContainer.appendChild(outerDiv);
        
    });

    
})

