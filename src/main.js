
import './style.css'

const plantsContainer = document.getElementById('plantsContainer')
const plantForm = document.getElementById('plantForm')
const openAddModal = document.getElementById('openAddModal')
const plantModal = document.getElementById('plantModal')
const closeModal = document.getElementById('closeModal')
const cancelModal = document.getElementById('cancelModal')
const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/
const quantityRegex = /^\d+$/
const priceRegex = /^\d+(\.\d+)?$/
const plantId = document.getElementById('plantId')
const totalPlants = document.getElementById('totalPlants')
const totalQuantity = document.getElementById('totalQuantity')
const totalValue = document.getElementById('totalValue')

let plants = []

async function loadPlants() {
    try {
        const response = await fetch('/plants.json')
        if (!response.ok) {
            throw new Error("Erreur de chargement")
        }
        const data = await response.json()
        plants = data
        displayPlants()
    } catch(error) {
        console.log(error)
    }
}

function displayPlants() {
    plantsContainer.innerHTML = ''
    totalPlants.textContent = plants.length
    const quantitySum = plants.reduce(function(total, plant) {
    return total + plant.quantite
    }, 0)
    totalQuantity.textContent = quantitySum

    const valueSum = plants.reduce(function(total, plant) {
    return total + (plant.quantite * plant.prix)
    }, 0)
    totalValue.textContent = valueSum + ' DH'

    for (let i = 0; i < plants.length; i++) {

        const card = document.createElement('div')
        card.className = 'plant-card'

        const image = document.createElement('img')
        image.src = plants[i].image
        image.alt = plants[i].nom

        const name = document.createElement('h3')
        name.textContent = plants[i].nom

        const scientificName = document.createElement('p')
        scientificName.textContent = plants[i].nomScientifique

        const category = document.createElement('p')
        category.textContent = 'Catégorie : ' + plants[i].categorie

        const exposure = document.createElement('p')
        exposure.textContent = 'Exposition : ' + plants[i].exposition

        const quantity = document.createElement('p')
        quantity.textContent = 'Quantité : ' + plants[i].quantite
        if (plants[i].quantite <= 5) {
            quantity.classList.add('bg-red-100','text-red-700','px-3','py-1','rounded-full','text-sm','font-semibold')
        }

        const price = document.createElement('p')
        price.textContent = 'Prix : ' + plants[i].prix + ' DH'

        const modifier = document.createElement('button')
        modifier.textContent = 'Modifier'
        modifier.classList.add("bg-blue-100","text-blue-700","px-4","py-2","rounded-lg","text-sm","font-medium","hover:bg-blue-200","transition")

        const supprimer = document.createElement("button")
        supprimer.textContent = 'supprimer'
        supprimer.classList.add("bg-red-100", "text-red-700", "px-4", "py-2", "rounded-lg", "text-sm", "font-medium", "hover:bg-red-200", "transition")

         modifier.addEventListener('click', function() {
         plantModal.classList.remove('hidden')
         plantModal.classList.add('flex')
         plantId.value = plants[i].id
         document.getElementById('plantName').value = plants[i].nom
         document.getElementById('scientificName').value = plants[i].nomScientifique
         document.getElementById('plantCategory').value = plants[i].categorie
         document.getElementById('plantExposure').value = plants[i].exposition
         document.getElementById('plantQuantity').value = plants[i].quantite
         document.getElementById('plantPrice').value = plants[i].prix
         document.getElementById('plantImage').value = plants[i].image
         })

        supprimer.addEventListener('click', function() {
        if (window.confirm("Voulez-vous supprimer cette plante?")) {
        plants = plants.filter(function(plant) {
            return plant.id !== plants[i].id
        })
        displayPlants()
    }
})
        card.appendChild(image)
        card.appendChild(name)
        card.appendChild(scientificName)
        card.appendChild(category)
        card.appendChild(exposure)
        card.appendChild(quantity)
        card.appendChild(price)
        card.appendChild(modifier)
        card.appendChild(supprimer)
        plantsContainer.appendChild(card)
    }
    
}

loadPlants()
openAddModal.addEventListener("click", function() {
    plantModal.classList.remove('hidden')
    plantModal.classList.add('flex')
})

closeModal.addEventListener("click", function() {
    plantModal.classList.add("hidden")
    plantModal.classList.remove("flex")
})

cancelModal.addEventListener('click', function() {
    plantModal.classList.add('hidden')
    plantModal.classList.remove('flex')
})

plantForm.addEventListener("submit", function(event) {
    event.preventDefault()

    const name = document.getElementById("plantName").value
    const scientificName = document.getElementById("scientificName").value
    const category = document.getElementById("plantCategory").value
    const exposure = document.getElementById('plantExposure').value
    const quantityValue = document.getElementById('plantQuantity').value
    const priceValue = document.getElementById('plantPrice').value
    const quantity = Number(quantityValue)
    const price = Number(priceValue)
    const image = document.getElementById('plantImage').value
    const successMessage = document.getElementById('successMessage')
    const nameError = document.getElementById("nameError")
    const scientificNameError = document.getElementById("scientificNameError")
    const plantCategoryErorr = document.getElementById("plantCategoryErorr")
    const plantExposureErorr = document.getElementById("plantExposureErorr")
    const quantityError = document.getElementById("quantityError")
    const priceError = document.getElementById("priceError")
    const ModifiersuccessMessage = document.getElementById('ModifiersuccessMessage')
    let hasError = false

    if (name.trim() === "") {
    nameError.textContent = "Veuillez saisir le nom de la plante"
    nameError.classList.remove("hidden")
    // return
    hasError = true
    } else if (!nameRegex.test(name)) {
    nameError.textContent = "Le nom doit contenir uniquement des lettres"
    nameError.classList.remove("hidden")
    // return
    hasError = true
    } else {
    nameError.textContent = ""
    nameError.classList.add("hidden")
    }

    if (scientificName === "") {
    scientificNameError.textContent = "Veuillez saisir le nom scientifique de la plante"
    scientificNameError.classList.remove("hidden")
    // return
    hasError = true
    } else if (!nameRegex.test(scientificName)) {
    scientificNameError.textContent = "Le nom scientifique doit contenir uniquement des lettres"
    scientificNameError.classList.remove("hidden")
    // return
    hasError = true
    } else {
    scientificNameError.textContent = ""
    scientificNameError.classList.add("hidden")
    }

    if (category === "") {
        plantCategoryErorr.textContent = "Veuillez saisir la catégorie de la plante"
        plantCategoryErorr.classList.remove("hidden")
        // return
        hasError = true
    } else {
        plantCategoryErorr.textContent = ""
        plantCategoryErorr.classList.add("hidden")
    }

    if (exposure === "") {
        plantExposureErorr.textContent = "Veuillez saisir l'exposition de la plante"
        plantExposureErorr.classList.remove("hidden")
        // return
        hasError = true
    } else {
        plantExposureErorr.textContent = ""
        plantExposureErorr.classList.add("hidden")
    }

    if (quantityValue === "" || !quantityRegex.test(quantityValue)) {
    quantityError.textContent = "Veuillez saisir une quantité sous forme d'un nombre entier"
    quantityError.classList.remove("hidden")
    // return
    hasError = true
    } else {
    quantityError.textContent = ""
    quantityError.classList.add("hidden")
    }

    if (priceValue === "" || !priceRegex.test(priceValue) || price <= 0) {
    priceError.textContent = "Veuillez saisir un prix supérieur à 0"
    priceError.classList.remove("hidden")
    // return
    hasError = true
    } else {
    priceError.textContent = ""
    priceError.classList.add("hidden")
    }
    if (hasError) {
    return
}

    const newPlant = {
        id: Date.now(),
        nom: name,
        nomScientifique: scientificName,
        categorie: category,
        exposition: exposure,
        quantite: quantity,
        prix: price,
        image: image
    }
    const isEditing = plantId.value !== ""
    if (!isEditing) { 
    plants.push(newPlant)
    } else {
    for (let i = 0; i < plants.length; i++) {
    if (plants[i].id == plantId.value) {
        plants[i] = newPlant
    }
    }
    }
    plantForm.reset()
    plantId.value = ""
    // console.log(plants)
    displayPlants()
    plantModal.classList.add('hidden')
    plantModal.classList.remove('flex')
    plantForm.reset()
    if (!isEditing) {
    successMessage.classList.remove('hidden')
    setTimeout(function() {
        successMessage.classList.add('hidden')
    }, 3000)
} else {
    ModifiersuccessMessage.classList.remove('hidden')
    setTimeout(function() {
        ModifiersuccessMessage.classList.add('hidden')
    }, 3000)
}
})
