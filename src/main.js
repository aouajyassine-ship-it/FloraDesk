import './style.css'

const plantsContainer = document.getElementById('plantsContainer')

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

