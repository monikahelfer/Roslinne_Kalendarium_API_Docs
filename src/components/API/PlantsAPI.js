/**
 * @file Plants API
 * @ignore
 */

/**
 * API base URL
 * @ignore
 */
// Firestore Firebase
const url = 'https://us-central1-roslinne--kalendarium.cloudfunctions.net/plant';
// JSON server & mocs (JSON Placeholder & Mocky)
// const url = "http://localhost:3000/plants";
// const url = "https://my-json-server.typicode.com/monikahelfer/Roslinne_Kalendarium/plants";
// const url = "https://run.mocky.io/v3/3abcba7c-bf2d-40b8-9d93-59706a0d9935";

/**
 * The Plant data structure.
 * @typedef {Object} Plant
 * @property {string} id - The unique identifier for the plant.
 * @property {string} species - The species, cultivar, or common name of the plant.
 * @property {('often'|'moderate'|'rare')} watering - The watering frequency for the plant:
 *  - Often: The plant requires to be watered twice a week.
 *  - Moderate: The plant requires to be watered once a week.
 *  - Rare: The plant requires to be watered every two weeks.
 * @property {('distill'|'tap')} waterType - The type of water for watering, either distilled or tap.
 * @property {('often'|'moderate'|'rare')} fertilizing - The fertilizing frequency for the plant:
 *  - Often: The plant requires to be fertilized biweekly.
 *  - Moderate: The plant requires to be fertilized once a month.
 *  - Rare: The plant requires to be fertilized once every six weeks.
 * @property {string} lastRepoting - The date of last repotting.
 */

/**
 * Fetches all plants from the server.
 * @async
 * @function getPlants
 * @param {Function} callback - The callback function that receives an array of Plant objects.
 * @returns {Promise<void>}
 * @throws {Error} Logs an error to console if fetch fails.
 * 
 * @example
 * getPlants((plants) => {
 *   console.log(`Retrieved ${plants.length} plants`);
 *   setPlantList(plants);
 * });
 */
export const getPlants = callback => {
    fetch(url)
    .then(response => response.json())
    .then(data => callback(data))
    .catch(error => console.log(error));
}

/**
 * Adds a new plant to the database.
 * @async
 * @function addPlant
 * @param {Plant} plantData - The plant object to add to the database.
 * @param {Function} callback - The callback function that receives the server response.
 * @returns {Promise<void>}
 * @throws {Error} Logs an error to console if fetch fails.
 * 
 * @example
 * const newPlant = {
 *   id: '_abc123',
 *   species: 'Monstera Deliciosa',
 *   watering: 'moderate',
 *   waterType: 'tap',
 *   fertilizing: 'moderate',
 *   lastRepoting: '2024-01-15'
 * };
 * addPlant(newPlant, (response) => console.log('Added:', response));
 */
export const addPlant = (plantData, callback) => {
    fetch((url), {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(plantData)
    })
    .then(response => response.text())
    .then(data => callback(data))
    .catch(error => console.log(error));
}

/**
 * Removes a plant from the database.
 * @async
 * @function removePlant
 * @param {string} id - The unique identifier of the plant to remove.
 * @param {Function} callback - The callback function that receives the removed plant's ID.
 * @returns {Promise<void>}
 * @throws {Error} Logs an error to console if fetch fails.
 * 
 * @example
 * removePlant('_abc123', (id) => {
 *   console.log(`Plant ${id} removed`);
 * });
 */
export const removePlant = (id, callback) => {
    fetch((`${url}/${id}`), {
        method: "DELETE"
    })
    .then(response => response.text())
    .then(callback(id))
    .catch(error => console.log(error));
}

/**
 * Updates an existing plant in the database.
 * @async
 * @function editPlant
 * @param {string} id - The unique identifier of the plant to edit.
 * @param {Plant} plantData - The updated plant data.
 * @param {Function} callback - The callback function that receives the plant ID and updated data.
 * @returns {Promise<void>}
 * @throws {Error} Throws an error if response is incorrect and logs it to the console.
 * 
 * @example
 * const updatedPlant = {
 *   id: '_abc123',
 *   species: 'Monstera Deliciosa',
 *   watering: 'often',
 *   waterType: 'distill',
 *   fertilizing: 'often',
 *   lastRepoting: '2024-03-20'
 * };
 * editPlant('_abc123', updatedPlant, (id, data) => {
 *   console.log(`Plant ${id} updated`);
 * });
 */
export const editPlant = async (id, plantData, callback) => {
  try {
    const response = await fetch(`${url}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(plantData),
    });

    if (!response.ok) {
      throw new Error('Failed to edit plant');
    }

    const data = await response.json();
    callback(id, data);
  } catch (error) {
    console.error('Error editing plant:', error);
  }
};
