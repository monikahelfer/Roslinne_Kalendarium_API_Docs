/**
 * @file PlantsList
 * @ignore
 */

import './PlantsList.scss';

import {Plant} from '../Plant/Plant.js';

/**
 * @typedef {Object} PlantsListProps
 * @ignore
 */

/**
 * The plants list display component.
 * @component
 * @param {Object} props - The component props.
 * @param {Array<Plant>} props.listOfPlants - The array of plant objects to display.
 * @param {Function} props.onRemove - The callback function for plant removal.
 * @param {Function} props.onEdit - The callback function for plant editing.
 * @description Displays all plants in a scrollable list with:
 * - Total plant count in heading.
 * - Individual plant components for each plant.
 * - The remove and edit functionality passed down to children.
 * 
 * @returns {JSX.Element} The section containing list of all plants.
 * 
 * @example
 * <PlantList
 *   listOfPlants={plants}
 *   onRemove={handleRemove}
 *   onEdit={handleEdit}
 * />
 */
function PlantList(props) {

    return (
        <section id="plant-list" className="plant-list">
            <div className="box">
            <h2>Lista moich {props.listOfPlants.length} roślin</h2>
                <ul>
                    {props.listOfPlants.map((plant, index) => {
                        return(
                            <Plant 
                            key={index} 
                            onRemove={props.onRemove} 
                            onEdit={props.onEdit} 
                            plantID={plant.id} 
                            plantSpecies={plant.species} 
                            plantWatering = {plant.watering}
                            plantWaterType={plant.waterType}
                            plantFertilizing={plant.fertilizing}
                            plantLastRepoting={plant.lastRepoting}
                            />
                        )
                    })}
                </ul>
            </div>
        </section>
    );
  }

export default PlantList;