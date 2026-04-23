/**
 * @file Plant
 * @ignore
 */

import './Plant.scss';

import { useState } from 'react';

import { EditPlantForm } from '../EditPlantForm/EditPlantForm.js';
import { removePlant } from './../API/PlantsAPI.js';

/**
 * @typedef {Object} PlantProps
 * @ignore
 */

/**
 * The individual plant display component.
 * @component
 * @param {Object} props - The component props.
 * @param {string} props.plantID - The unique plant identifier.
 * @param {string} props.plantSpecies - The species, cultivar, or common name of the plant.
 * @param {('often'|'moderate'|'rare')} props.plantWatering - The watering frequency.
 * @param {('distill'|'tap')} props.plantWaterType - The type of water.
 * @param {('often'|'moderate'|'rare')} props.plantFertilizing - The fertilizing frequency.
 * @param {string} props.plantLastRepoting - The last repotting date.
 * @param {Function} props.onRemove - The callback for plant removal.
 * @param {Function} props.onEdit - The callback for plant editing.
 * @description Displays a single plant with:
 * - The species, cultivar, or common name of the plant.
 * - The expandable details: watering, water type, fertilizing, and last repotting.
 * - The edit button to modify plant information.
 * - The remove button to delete plant.
 * 
 * @returns {JSX.Element} The plant list item with details and controls.
 * 
 * @example
 * <Plant
 *   plantID="_abc123"
 *   plantSpecies="Monstera Deliciosa"
 *   plantWatering="moderate"
 *   plantWaterType="tap"
 *   plantFertilizing="moderate"
 *   plantLastRepoting="2024-01-15"
 *   onRemove={handleRemove}
 *   onEdit={handleEdit}
 * />
 */
export function Plant(props) {

    /**
     * Plant info visibility
     * @ignore
     */
    const [plantInfo, setPlantInfo] = useState(false);
    
    /**
     * Edit form visibility
     * @ignore
     */
    const [showForm, setShowForm] = useState(false);

    /**
     * Toggle plant details
     * @ignore
     */
    const togglePlantInfo = () => {
        if (plantInfo === false){
            setPlantInfo(true);
        }else if (plantInfo === true){
            setPlantInfo(false);
        }
    }

    /**
     * Toggle edit form
     * @ignore
     */
    const togglePlantForm = () => {
        if (showForm === false){
            setShowForm(true);
        }else if (showForm === true){
            setShowForm(false);
        }
    }

    /**
     * Handle plant removal
     * @ignore
     */
    const handleRemovePlant = () => {
        removePlant(props.plantID, props.onRemove);
    };

    /**
     * Convert watering code to display text
     * @ignore
     */
    const displayPlantWatering = (watering) => {
        if (watering === 'often'){
            return('Dwa razy w tygodniu');
        }else if (watering === 'moderate'){
            return('Raz w tygodniu');
        }else if (watering === 'rare'){
            return('Raz na dwa tygodnie');
        }
    }

    /**
     * Convert water type code to display text
     * @ignore
     */
    const displayPlantWaterType = (waterType) => {
        if (waterType === 'distill'){
            return('Destylowana');
        }else if (waterType === 'tap'){
            return('Filtrowana');
        }
    }

    /**
     * Convert fertilizing code to display text
     * @ignore
     */
    const displayPlantFertilizing = (fertilizing) => {
        if (fertilizing === 'often'){
            return('Często');
        }else if (fertilizing === 'moderate'){
            return('Umiarkowanie');
        }else if (fertilizing === 'rare'){
            return('Wcale');
        }
    }

    /**
     * Close edit form
     * @ignore
     */
    const handler = () => {
        setShowForm(false);
    }

    return (
        <div className="plant-list__item">
            <div className="displayed-list">
                <li className="list-element">{props.plantSpecies}</li>
                <div className="buttons">
                    {!showForm && (
                    <button onClick={togglePlantInfo}>
                        {plantInfo ? (<i className="fas fa-minus-circle"></i>) : (<i className="fas fa-plus-circle"></i>)}
                    </button>
                    )}
                    {plantInfo && (
                    <button onClick={togglePlantForm}><i className="far fa-edit"></i></button>
                    )}
                    <button onClick={handleRemovePlant}><i className="fas fa-trash-alt"></i></button>
                </div>
            </div>
            {plantInfo && (
                showForm ? (
                    <EditPlantForm 
                    onSubmit = {props.onEdit} 
                    id={props.plantID} 
                    species={props.plantSpecies} 
                    action={handler} 
                    plantWatering = {props.plantWatering}
                    plantWaterType={props.plantWaterType}
                    plantFertilizing={props.plantFertilizing}
                    plantLastRepoting={props.plantLastRepoting}
                    />
                ) : (
                <ul className="plant--details" >
                    <li>Podlewanie: {displayPlantWatering(props.plantWatering)}</li>
                    <li>Rodzaj wody: {displayPlantWaterType(props.plantWaterType)}</li>
                    <li>Nawożenie: {displayPlantFertilizing(props.plantFertilizing)}</li>
                    <li>Ostatnie przesadzanie: {props.plantLastRepoting}</li>
                </ul>
                )
            )}
        </div>
    );
  }