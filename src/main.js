import './style.css'

let plants =[]

async function loadPlants() {
    try{
        const response = await fetch('/plants.json')
        if (!response.ok) {
        throw new Error("Erreur de chargement");
        }
        const data = await response.json()
        plants = data
        console.log(plants)
    }catch(error){
        console.log(error)
    }
}
loadPlants()