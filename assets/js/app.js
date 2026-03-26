const cl = console.log;

const recipeForm = document.getElementById('recipeForm')
const namecontrol = document.getElementById('name')
const cuisinecontrol = document.getElementById('cuisine')
const imagecontrol = document.getElementById('image')
const prepTimecontrol = document.getElementById('prepTime')
const cookTimecontrol = document.getElementById('cookTime')
const difficultycontrol = document.getElementById('difficulty')
const ingredientscontrol = document.getElementById('ingredients')
const instructionscontrol = document.getElementById('instructions')
const recipeContainer = document.getElementById('recipeContainer')
const spinner = document.getElementById('spinner')
const Updaterecipe = document.getElementById('Updaterecipe')
const addrecipe = document.getElementById('addrecipe')
const BASE_URL = `https://dummyjson.com`
const RECIPE_URL = `https://dummyjson.com/recipes`



function snacbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}

function tooglespinner() {
    spinner.classList.toggle('d-none')
}

function MakeApiCall(method_name, apiurl, msgbody = null, cbfunc) {
    tooglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open(method_name, apiurl, true)
    xhr.send(msgbody)
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)
            if (method_name === 'POST') {
                let RecipeArr = { ...JSON.parse(msgbody), ...res }
                cbfunc(RecipeArr)
                return
            }
            if (method_name === 'PATCH') {
                cbfunc(JSON.parse(msgbody))
                return
            }
            cbfunc(res)
            tooglespinner()
        } else {
            tooglespinner()
            snacbar(`Something Went Wrong !!!`, 'error')
        }
    }

}


//read

function createrecipecard(arr) {
    let RecipeArr = arr.recipes
    let result = '';
    for (let i = RecipeArr.length - 1; i >= 0; i--) {
        result += `
        <div class="col-md-4 mb-4" id="${RecipeArr[i].id}">
                <div class="card recipe-card shadow h-100">
                    <img src="${RecipeArr[i].image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${RecipeArr[i].name}</h5>
                        <p>
                            <b>Cuisine:</b> ${RecipeArr[i].cuisine}
                        </p>
                        <p>
                            <b>Difficulty:</b> ${RecipeArr[i].difficulty}
                        </p>
                        <p>
                            ⭐ ${RecipeArr[i].rating} (${RecipeArr[i].reviewCount} reviews)
                        </p>
                        <p>
                            ⏱ Prep: ${RecipeArr[i].prepTimeMinutes} min
                        </p>
                        <p>
                            🔥 Cook: ${RecipeArr[i].cookTimeMinutes} min
                        </p>
                        <p>
                            🍽 Servings: ${RecipeArr[i].servings}
                        </p>
                        <hr>
                        <h6>Ingredients</h6>
                       <ul>
                            ${RecipeArr[i].ingredients.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                        <h6>Instructions</h6>
                        <ol>
                            ${RecipeArr[i].instructions.map(step => `<li>${step}</li>`).join("")}
                        </ol>
                    </div>
                    
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                </div>
            </div>
            </div>`
    }

    recipeContainer.innerHTML = result;
}

MakeApiCall('GET', RECIPE_URL, null, createrecipecard)

//create


function onrecipesubmit(eve) {
    eve.preventDefault()
    let recipe_obj = {
        name: namecontrol.value,
        ingredients: [
            ingredientscontrol.value
        ],
        instructions: [
            instructionscontrol.value
        ],
        prepTimeMinutes: prepTimecontrol.value,
        cookTimeMinutes: cookTimecontrol.value,
        servings: 4,
        difficulty: difficultycontrol.value,
        cuisine: cuisine.value,
        caloriesPerServing: 300,
        tags: ["Pizza", "Italian"],
        userId: 166,
        image: imagecontrol.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: ["Dinner"]
    };

    recipeForm.reset()

    MakeApiCall("POST", `${RECIPE_URL}/add`, JSON.stringify(recipe_obj), recipesubmit)

    function recipesubmit(obj) {
        let col = document.createElement('div')
        col.className = 'col-md-4 mb-4'
        col.id = obj.id
        col.innerHTML = `
        <div class="card recipe-card shadow h-100">
                    <img src="${obj.image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${obj.name}</h5>
                        <p>
                            <b>Cuisine:</b> ${obj.cuisine}
                        </p>
                        <p>
                            <b>Difficulty:</b> ${obj.difficulty}
                        </p>
                        <p>
                            ⭐ ${obj.rating} (${obj.reviewCount} reviews)
                        </p>
                        <p>
                            ⏱ Prep: ${obj.prepTimeMinutes} min
                        </p>
                        <p>
                            🔥 Cook: ${obj.cookTimeMinutes} min
                        </p>
                        <p>
                            🍽 Servings: ${obj.servings}
                        </p>
                        <hr>
                        <h6>Ingredients</h6>
                       <ul>
                            ${obj.ingredients.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                        <h6>Instructions</h6>
                        <ol>
                            ${obj.instructions.map(step => `<li>${step}</li>`).join("")}
                        </ol>
                    </div>
                    
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                </div>
            </div>`

        recipeContainer.prepend(col)
        tooglespinner()
        snacbar(`The New recipe Is Added Successfully !!`, 'success')
    }
}


function onEdit(ele) {
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${BASE_URL}/recipes/${EDIT_ID}`

    MakeApiCall('GET', EDIT_URL, null, patchdata)

    function patchdata(obj) {
        imagecontrol.value = obj.image
        namecontrol.value = obj.name
        cuisinecontrol.value = obj.cuisine
        difficultycontrol.value = obj.difficulty
        prepTimecontrol.value = obj.prepTimeMinutes
        cookTimecontrol.value = obj.cookTimeMinutes
        ingredientscontrol.value = obj.ingredients.join(',')
        instructionscontrol.value = obj.instructions.join(',')

        Updaterecipe.classList.remove('d-none')
        addrecipe.classList.add('d-none')
    }
}

function onupdaterecipe() {
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATE_URL = `${BASE_URL}/recipes/${UPDATE_ID}`
    let UPDATED_OBJ = {
        name: namecontrol.value,
        ingredients: [
            ingredientscontrol.value
        ],
        instructions: [
            instructionscontrol.value
        ],
        prepTimeMinutes: prepTimecontrol.value,
        cookTimeMinutes: cookTimecontrol.value,
        servings: 4,
        difficulty: difficultycontrol.value,
        cuisine: cuisine.value,
        caloriesPerServing: 300,
        tags: ["Pizza", "Italian"],
        userId: 166,
        image: imagecontrol.value,
        rating: 4.6,
        reviewCount: 98,
        mealType: ["Dinner"]

    }

    MakeApiCall('PATCH', UPDATE_URL, JSON.stringify(UPDATED_OBJ), updaterecipe)

    function updaterecipe(obj) {
        let col = document.getElementById(UPDATE_ID)
        col.innerHTML = `
          <div class="card recipe-card shadow h-100">
                    <img src="${obj.image}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${obj.name}</h5>
                        <p>
                            <b>Cuisine:</b> ${obj.cuisine}
                        </p>
                        <p>
                            <b>Difficulty:</b> ${obj.difficulty}
                        </p>
                        <p>
                            ⭐ ${obj.rating} (${obj.reviewCount} reviews)
                        </p>
                        <p>
                            ⏱ Prep: ${obj.prepTimeMinutes} min
                        </p>
                        <p>
                            🔥 Cook: ${obj.cookTimeMinutes} min
                        </p>
                        <p>
                            🍽 Servings: ${obj.servings}
                        </p>
                        <hr>
                        <h6>Ingredients</h6>
                       <ul>
                            ${obj.ingredients.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                        <h6>Instructions</h6>
                        <ol>
                            ${obj.instructions.map(step => `<li>${step}</li>`).join("")}
                        </ol>
                    </div>
                    
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Remove</button>
                </div>
            </div>`

            recipeForm.reset()
            Updaterecipe.classList.add('d-none')
            addrecipe.classList.remove('d-none')

            tooglespinner()
            snacbar(`The recipe is Updated Successfully !!!`, 'success')
    }
}


function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id
    localStorage.setItem('REMOVE_ID',REMOVE_ID)

     Swal.fire({
        title: "Are You Sure Do You Want To Delete This?",
         showCancelButton: true,
         confirmButtonText: "remove",

    }).then((result) => {
        if (result.isConfirmed) {
           let REMOVE_URL = `${BASE_URL}/recipes/${REMOVE_ID}`

            MakeApiCall("DELETE", REMOVE_URL, null, deletecard)

        }
    });

    function deletecard(){
        let REMOVE_ID = localStorage.getItem('REMOVE_ID')
        localStorage.removeItem('REMOVE_ID')
        let card = document.getElementById(REMOVE_ID)
        card.remove()
        snacbar(`The Given recipe Is Deleted Successfully !!!`, 'success')
    }

}
recipeForm.addEventListener('submit', onrecipesubmit)
Updaterecipe.addEventListener('click', onupdaterecipe)