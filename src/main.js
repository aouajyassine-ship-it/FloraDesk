import './style.css'

async function loadPlants() {
    try{
        const response = await fetch('/data/plants.json')
        if (!response.ok) {
        throw new Error("Erreur de chargement");
        }
        const data = await response.json()
        console.log(data)
    }catch(error){
        console.log(error)
    }
}
loadPlants()