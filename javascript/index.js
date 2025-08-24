

let allRecipes = [];  // storage all data or recipes in array 



async function getMeal(meal){

  let response = await  fetch(`https://forkify-api.herokuapp.com/api/search?q=${meal}`)
  let data = await response.json();      
  allRecipes = data.recipes;
  displayMeals(allRecipes)    // View all recipes
//   console.log(allRecipes); 
}

getMeal("beef")

// =================== FUNCTION TO DISPLAY MEALS ===================\\
function displayMeals(list){
   var meals ='';
   for (let i = 0; i < list.length; i++) {
       meals +=
       `
        <div class="col-md-3 cards">
                       <div class="text-center bg-info p-3 rounded-3">
                           <div class="image">
                               <img class="w-100" src="${list[i].image_url}" alt="" srcset="">
                           </div>
                           <h4>${list[i].publisher}</h4>
                           <p>${list[i].title}</p>
                           <div class="buttons_container">
                               <button class="btn btn-success"><a href="${list[i].source_url}" target="_blank" class="nav-link text-dark  " >Source</a></button>
                               <button class="btn btn-warning"  data-bs-target="#exampleModal" data-bs-toggle="modal" onClick="getRecipeDetails(${list[i].recipe_id})" >Details</button>
                           </div>
                       </div>
                   </div>
       ` 
   }
   document.getElementById("myRecipes").innerHTML=meals;

}
// =================== end FUNCTION TO DISPLAY MEALS ===================\\

let buttons =document.querySelectorAll(".nav-item .nav-link")

for (let i = 0; i < buttons.length; i++) {
   buttons[i].addEventListener("click", function(e){
       getMeal(e.target.textContent);
   })
}

async function getRecipeDetails(id){
   let details =await fetch(`https://forkify-api.herokuapp.com/api/get?rId=${id}`)
   let recipe= await details.json()
   console.log(recipe.recipe);
   
   let description = `

   <div class="image">
           <img src="${recipe.recipe.image_url}" class="w-100" alt="details_image">
         </div>
         <h5 class="mt-2">${recipe.recipe.title}</h5>
   `
   document.getElementById("meal_details").innerHTML =description
}


// .......................section of search.............................\\
 let searchBox = document.getElementById("searchBox");
 let searchButton = document.getElementById("searchButton");
 searchButton.addEventListener("click", function(){   //    event for search
    let search = searchBox.value
    getMeal(search) ;    //// call function apis
 })
 
function searchMeals(searchMeal){  ////Filter recipes by name
    let filterRecipes = allRecipes.filter(recipes =>{
        return recipes.title.toLowerCase().includes(searchMeal.toLowerCase())
    })
   
    displayMeals(filterRecipes)
}

let searchInput = document.getElementById("searchBox");
searchInput.addEventListener("input",function(){
    searchMeals(searchInput.value)
})

  if (allRecipes.length === 0) {
    document.getElementById("myRecipes").innerHTML =`<p class ="text-danger fw-bold">No meals found. try another word.</p>`
}else{
    displayMeals(filterRecipes)
}

// ...........end of section of search...........\\


