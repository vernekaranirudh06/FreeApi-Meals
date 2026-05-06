export async function getResData(){
    try {
        const Res= await fetch("https://api.freeapi.app/api/v1/public/meals")

        const mealRes= await Res.json();
        if(!mealRes.success){
            throw new Error(mealRes.message);
        }
        return mealRes;

    } catch (error) {
        throw new Error(error.message);
    }
}

export  async  function getMeals(){

    try {
        const data= await getResData();
        if(!data.success){
            throw new Error("data not found");
        }
        return data["data"]['data'];
    
    } catch (error) {
        console.log(error.message);
    }
}