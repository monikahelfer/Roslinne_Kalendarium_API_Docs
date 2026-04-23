/**
 * @file Notification
 * @ignore
 */

import './Notification.scss';

/**
 * @typedef {Object} NotificationProps
 * @ignore
 */

/**
 * The watering notification component.
 * @component
 * @param {Object} props - The component props.
 * @param {Array<Plant>} props.plantList - The array of plants that need watering today.
 * @description Displays a notification section showing:
 * - The heading indicating watering is needed.
 * - The list of plant species that need watering today.
 * 
 * @returns {JSX.Element} The section with the list of plants to water.
 * 
 * @example
 * <Notification plantList={plantsNeedingWater} />
 */
function Notification(props) {

    return (
        <section id="notification" className="notification">
            <div className="box">
            <h2>Dzisiaj oczekują podlania:</h2>
                <ul>
                    {props.plantList.map((plant, index) => {
                        return(
                            <div key={index} className="plant-list__item">
                                <li>{plant.species}</li>
                            </div>
                        )
                    })}
                </ul>
            </div>
        </section> 
    );
  }

export default Notification;