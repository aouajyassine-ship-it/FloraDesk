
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
const weatherForm = document.getElementById('weatherForm')
const cityInput = document.getElementById('cityInput')
const weatherDescription = document.getElementById('weatherDescription')
const weatherSearchBtn = document.getElementById('weatherSearchBtn')
const searchInput = document.getElementById('searchInput')
const emptyState = document.getElementById('emptyState')
const categoryFilter = document.getElementById('categoryFilter')
const sortSelect = document.getElementById("sortSelect")
const weatherError = document.getElementById('weatherError')
const scientificNameError = document.getElementById("scientificNameError")
const plantsCount = document.getElementById('plantsCount')

let plants = []

// Chargement des plantes depuis le fichier JSON avec Fetch
async function loadPlants() {
    try {
        const response = await fetch('/plants.json')
        if (!response.ok) {
            throw new Error("Erreur de chargement")
        }
        const data = await response.json()
        // window.getPlants = function() {
        // return plants
        //  }
        plants = data
        displayPlants()

    } catch(error) {
        // console.log(error)
    }
}
// Recherche des coordonnées géographiques et récupération des données météorologiques
async function city(name) {
    try {
        weatherError.textContent = ''
        weatherError.classList.add('hidden')
        weatherSearchBtn.textContent = 'Chargement...'
        weatherSearchBtn.disabled = true
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=10&language=fr&format=json`)
        if (!response.ok) {
        throw new Error("Erreur lors de la recherche de la ville")
    }
        const data = await response.json()
        if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable")
    }
        // console.log(data)
            const latitude = data.results[0].latitude
            const longitude = data.results[0].longitude
            const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&timezone=auto`)
            if (!weatherResponse.ok) {
            throw new Error("Erreur lors du chargement de la météo")
         }
            const weatherData = await weatherResponse.json()
            // console.log(weatherData)
            // console.log(weatherData.current.temperature_2m)
            document.getElementById('weatherTemperature').textContent = weatherData.current.temperature_2m + '°'
            weatherDescription.classList.add("hidden")
            document.getElementById('weatherWind').textContent = weatherData.current.wind_speed_10m + ' km/h'
            document.getElementById('weatherRain').textContent = weatherData.current.precipitation + ' mm'
            const precipitation = weatherData.current.precipitation
            // const precipitation = 2
            if (precipitation > 0) {
            document.getElementById('wateringAdvice').textContent = "🌧️ Il pleut ! Réduisez l'arrosage de vos plantes."
            } else {
            document.getElementById('wateringAdvice').textContent = "☀️ Pas de précipitations. Pensez à arroser vos plantes selon leurs besoins."
             }
        } catch(error) {
          console.log(error)
          weatherError.textContent = error.message
          weatherError.classList.remove('hidden')
        }finally {
    weatherSearchBtn.textContent = 'Vérifier ↗'
    weatherSearchBtn.disabled = false
}
}
// city('Nador')
      weatherForm.addEventListener('submit', function(event) {
      event.preventDefault()
      const cityName = cityInput.value
      city(cityName)
    })

// Fonction principale pour afficher les plantes et actualiser le tableau de bord
function displayPlants() {
    plantsContainer.innerHTML = ''

    if (plants.length === 0) {
    emptyState.classList.remove('hidden')
    } else {
    emptyState.classList.add('hidden')
    }

    totalPlants.textContent = plants.length
    const quantitySum = plants.reduce(function(total, plant) {
    return total + plant.quantite
    }, 0)
    totalQuantity.textContent = quantitySum

    const valueSum = plants.reduce(function(total, plant) {
    return total + (plant.quantite * plant.prix)
    }, 0)
    totalValue.textContent = valueSum + ' DH'

    //la Recherche et le filtrage
    const searchValue = searchInput.value.toLowerCase()
    const categoryValue = categoryFilter.value
    let sortedPlants = [...plants]
    const sortValue = sortSelect.value
    if (sortValue === 'name-asc') {
    sortedPlants.sort(function(a, b) {
        return a.nom.localeCompare(b.nom)
    })
}
    if (sortValue === 'name-desc') {
    sortedPlants.sort(function(a, b) {
        return b.nom.localeCompare(a.nom) 
    })
}
    if (sortValue === 'price-asc') {
    sortedPlants.sort(function(a, b) {
        return a.prix - b.prix
    })
}
if (sortValue === 'price-desc') {
    sortedPlants.sort(function(a, b) {
        return b.prix - a.prix
    })
}
if (sortValue === 'quantity-asc') {
    sortedPlants.sort(function(a, b) {
        return a.quantite - b.quantite
    })
}
if (sortValue === 'quantity-desc') {
    sortedPlants.sort(function(a, b) {
        return b.quantite - a.quantite
    })
}

    let foundPlants = 0
// Parcours des plantes pour appliquer la recherche et le filtre

    for (let i = 0; i < sortedPlants.length; i++) {
        plantsCount.textContent = foundPlants
        if (!sortedPlants[i].nom.toLowerCase().includes(searchValue) || (categoryValue !== 'all' && sortedPlants[i].categorie !== categoryValue)) {
    continue
}
    foundPlants++
        // Création des éléments HTML de la carte de chaque plante 
        const card = document.createElement('div')
        card.className = 'plant-card'
        

        const image = document.createElement('img')
        image.src = sortedPlants[i].image
        image.alt = sortedPlants[i].nom

        const name = document.createElement('h3')
        name.textContent = sortedPlants[i].nom

        const scientificName = document.createElement('p')
        scientificName.textContent = sortedPlants[i].nomScientifique

        const category = document.createElement('p')
        category.textContent = 'Catégorie : ' + sortedPlants[i].categorie

        const exposure = document.createElement('p')
        exposure.textContent = 'Exposition : ' + sortedPlants[i].exposition

        const quantity = document.createElement('p')
        quantity.textContent = 'Quantité : ' + sortedPlants[i].quantite
        if (sortedPlants[i].quantite <= 5) {
            quantity.textContent = 'Stock critique : ' + sortedPlants[i].quantite
            quantity.classList.add('bg-red-100','text-red-700','px-3','py-1','rounded-full','text-sm','font-semibold')
        }

        const price = document.createElement('p')
        price.textContent = 'Prix : ' + sortedPlants[i].prix + ' DH'
        price.classList.add("prix-carte")

        const modifier = document.createElement('button')
        modifier.textContent = 'Modifier'
        modifier.classList.add("bg-blue-100","text-blue-700","px-4","py-2","rounded-lg","text-sm","font-medium","hover:bg-blue-200","transition")

        const supprimer = document.createElement("button")
        supprimer.textContent = 'supprimer'
        supprimer.classList.add("bg-red-100", "text-red-700", "px-4", "py-2", "rounded-lg", "text-sm", "font-medium", "hover:bg-red-200", "transition")

        // Ouverture du formulaire avec les informations de la plante sélectionnée
         modifier.addEventListener('click', function() {
         plantModal.classList.remove('hidden')
         plantModal.classList.add('flex')
         plantId.value = sortedPlants[i].id
         document.getElementById('plantName').value = sortedPlants[i].nom
         document.getElementById('scientificName').value = sortedPlants[i].nomScientifique
         document.getElementById('plantCategory').value = sortedPlants[i].categorie
         document.getElementById('plantExposure').value = sortedPlants[i].exposition
         document.getElementById('plantQuantity').value = sortedPlants[i].quantite
         document.getElementById('plantPrice').value = sortedPlants[i].prix
         document.getElementById('plantImage').value = sortedPlants[i].image
         })

        // Suppression de la plante après confirmation de l'utilisateur
        supprimer.addEventListener('click', function() {
        if (window.confirm("Voulez-vous supprimer cette plante?")) {
        plants = plants.filter(function(plant) {
            return plant.id !== sortedPlants[i].id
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
    if (foundPlants === 0 && plants.length > 0) {
    emptyState.classList.remove('hidden')
    } else if (foundPlants > 0) {
    emptyState.classList.add('hidden')
    }
    
}

// Chargement initial des plantes au démarrage de l'application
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
// Actualisation des cartes lors de la saisie dans la barre de recherche
searchInput.addEventListener('input', function() {
    displayPlants()
})
// Actualisation des plantes selon la catégorie sélectionnée
categoryFilter.addEventListener('change', function() {
    displayPlants()
})
sortSelect.addEventListener('change', function() {
    displayPlants()
})

// Validation du nom de la plante en temps réel pendant la saisie
document.getElementById('plantName').addEventListener('input', function() {
    const name = this.value

    if (name.trim() === '') {
        nameError.textContent = ''
        nameError.classList.add('hidden')
    } else if (!nameRegex.test(name)) {
        nameError.textContent = 'Le nom doit contenir uniquement des lettres'
        nameError.classList.remove('hidden')
    } else {
        nameError.textContent = ''
        nameError.classList.add('hidden')
    }
})

// Validation du nom scientifique en temps réel pendant la saisie
document.getElementById('scientificName').addEventListener('input', function() {
    const scientificName = this.value

    if (scientificName.trim() === '') {
        scientificNameError.textContent = ''
        scientificNameError.classList.add('hidden')
    } else if (!nameRegex.test(scientificName)) {
        scientificNameError.textContent = 'Le nom scientifique doit contenir uniquement des lettres'
        scientificNameError.classList.remove('hidden')
    } else {
        scientificNameError.textContent = ''
        scientificNameError.classList.add('hidden')
    }
})


// Gestion de la soumission du formulaire pour ajouter ou modifier une plante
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

    // Vérification du nom de la plante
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
    // Arrêt de la soumission si au moins une erreur est détectée
    if (hasError) {
    return
}

    // Création d'un objet contenant les informations de la plante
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
    // Ajout de la plante au tableau ou mise à jour de ses informations
    if (!isEditing) { 
    plants.push(newPlant)
    } else {
    for (let i = 0; i < plants.length; i++) {
    if (plants[i].id == plantId.value) {
        plants[i] = newPlant
    }
    }
    }
    // Réinitialisation du formulaire après l'enregistrement
    plantForm.reset()
    plantId.value = ""
    // console.log(plants)
    displayPlants()
    plantModal.classList.add('hidden')
    plantModal.classList.remove('flex')
    plantForm.reset()
    // Affichage du message correspondant à l'opération effectuée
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



// Écris une fonction qui reçoit en paramètres le tableau des plantes (plants) et une catégorie (category), et qui retourne un nouveau tableau contenant uniquement les plantes de cette catégorie dont le nom (name) contient la lettre "a".
function plante(plants,category){
    let table = []
    for(let i = 0 ; i < plants.length ; i++){
      if(plants[i].nom.includes("a")){
        table.push(plants[i].nom)
      }
    }
}
//appel la fonction
plante()

