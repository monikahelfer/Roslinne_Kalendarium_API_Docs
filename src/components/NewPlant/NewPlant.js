/**
 * @file NewPlant
 * @ignore
 */

import { NewPlantForm } from '../NewPlantForm/NewPlantForm.js';

import './NewPlant.scss';

/**
 * @typedef {Object} NewPlantProps
 * @ignore
 */

/**
 * The new plant section component.
 * @component
 * @param {Object} props - The component props.
 * @param {Function} props.addNewPlant - The callback function to handle new plant submission.
 * @description The wrapper component that displays:
 * - The section heading for adding new plants.
 * - The NewPlantForm component for data input.
 * 
 * @returns {JSX.Element} The section containing a new plant form.
 * 
 * @example
 * <NewPlant addNewPlant={handleAddPlant} />
 */
function NewPlant(props) {

    return (
        <section id="new-plant" className="new-plant">
          <div className="box">
          <h2>Dodaj nową roślinę</h2>
          <NewPlantForm onSubmit={props.addNewPlant}/>
          </div>
        </section>
    );
  }

export default NewPlant;