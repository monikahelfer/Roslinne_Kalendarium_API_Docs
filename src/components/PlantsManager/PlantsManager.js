/**
 * @file PlantsManager
 * @ignore
 */

import { useState, useEffect } from 'react';

import Menu from '../Menu/Menu.js';
import PlantList from "../PlantsList/PlantsList.js";
import NewPlant from "../NewPlant/NewPlant.js";
import Notification from "../Notification/Notification.js";

import {getPlants} from './../API/PlantsAPI';

/**
 * The main plants manager component.
 * @component
 * @description Manages the entire plant collection, including:
 * - Fetching plants from API on mount
 * - Calculating watering schedule based on current day and week
 * - Handling plant CRUD operations: add, remove, and edit
 * - Displaying watering notifications
 * 
 * @returns {JSX.Element} The main plant management interface.
 * 
 * @example
 * <PlantsManager />
 */
function PlantsManager() {

    /**
     * Plant list state
     * @ignore
     */
    const [plantList, setPlantList] = useState([]);
    
    /**
     * Plants to water state
     * @ignore
     */
    const [plantsToWater, setPlantsToWater] = useState(false);

    /**
     * Fetch plants on mount
     * @ignore
     */
    useEffect(() => {
      getPlants(setPlantList);
    }, []);

    /**
     * Calculate watering schedule
     * @ignore
     */
    useEffect(() => {
      const currentDate = new Date();
      const currentDayOfWeek = currentDate.getDay();
      const currentWeekNumber = require('current-week-number');

      if (currentDayOfWeek === 3){
        setPlantsToWater(plantList.filter((plant) => plant.watering === "often"));
      }else if (currentDayOfWeek === 6){
        if(currentWeekNumber(currentDate) % 2 !== 0){
          setPlantsToWater(plantList);
        }else{
          setPlantsToWater(plantList.filter((plant) => plant.watering === "moderate" || plant.watering === "often"));
        }
      } else {
        setPlantsToWater([]);
      }
    }, [plantList])


    /**
     * Add new plant
     * @ignore
     */
    const handleAddNewPlant = plantData => {
      setPlantList(previousPlants => [...previousPlants, plantData]);
    }

    /**
     * Remove plant
     * @ignore
     */
    const handleRemovePlant = id => {
      setPlantList(previousList => previousList.filter(plant => plant.id !== id))
    }

    /**
     * Edit plant
     * @ignore
     */
    const handleEditPlant = (id, data) => {
      setPlantList(previousList => previousList.map(plant => {
        if(plant.id !== id){
          return plant;
        } else {
          return {...data};
        }
      }))
    }

  return (
    <>
      <Menu />
      {plantsToWater.length > 0 &&
       <Notification plantList={plantsToWater}/>
      }
      <NewPlant addNewPlant={handleAddNewPlant}/>
      <PlantList listOfPlants={plantList} onRemove={handleRemovePlant} onEdit={handleEditPlant}/>
    </>
  );
}

export default PlantsManager;