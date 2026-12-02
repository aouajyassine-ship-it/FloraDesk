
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

        const price = document.createElement('p')
        price.textContent = 'Prix : ' + plants[i].prix + ' DH'

        card.appendChild(image)
        card.appendChild(name)
        card.appendChild(scientificName)
        card.appendChild(category)
        card.appendChild(exposure)
        card.appendChild(quantity)
        card.appendChild(price)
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

    plants.push(newPlant)
    // console.log(plants)
    displayPlants()
    plantForm.reset()
    plantModal.classList.add('hidden')
    plantModal.classList.remove('flex')
    successMessage.classList.remove('hidden')
    setTimeout(function() {
        successMessage.classList.add('hidden')
    }, 3000)
})
