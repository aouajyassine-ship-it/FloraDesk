import './style.css'

const plantsContainer = document.getElementById('plantsContainer')
const plantForm = document.getElementById('plantForm')
const openAddModal = document.getElementById('openAddModal')
const plantModal = document.getElementById('plantModal')
const closeModal = document.getElementById('closeModal')
const cancelModal = document.getElementById('cancelModal')

let plants =[]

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
const quantity = Number(document.getElementById('plantQuantity').value)
const price = Number(document.getElementById('plantPrice').value)
const image = document.getElementById('plantImage').value
const successMessage = document.getElementById('successMessage')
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
displayPlants()
plantForm.reset()

plantModal.classList.add('hidden')
plantModal.classList.remove('flex')
successMessage.classList.remove('hidden')
setTimeout(function() {
    successMessage.classList.add('hidden')
}, 3000)

})

