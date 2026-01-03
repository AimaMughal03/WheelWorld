import { useParams } from 'react-router-dom';
import CarsData from './CarsData';
import styles from '../src/css/CarDetails.module.css'
import Button from '../src/css/Button';

const CarDetails = () => {
  const { id } = useParams();

  const car = CarsData.find((c) => c.id === Number(id));

  if (!car) {
    return <h2>Car not found</h2>;
  }

  return (
    <div>
      <div  className={styles.container}>
        <div className={styles.carImage}>
          <img src={car.image}  />
        </div>
        <div className={styles.details}>
          <h1>{car.name}</h1>
          <p><b>Company:</b> {car.company}</p>
          <p><b>Price:</b> {car.price}</p>
          <p><b>Fuel:</b> {car.fuel}</p>
          <p><b>Transmission:</b> {car.transmission}</p>
          {car.engine && <p><b>Engine:</b> {car.engine}</p>}
          {car.power && <p><b>Power:</b> {car.power}</p>}

          {/* <h3>Available Colors</h3>
          <ul>
            {car.colors?.map((color) => (
              <li key={color}>{color}</li>
            ))}
          </ul> */}
          <Button name="Reserve Now" ></Button>
          <Button name="Save to Wishlist" ></Button>
        </div>

      </div>
      <div className={styles.pros_cons}>
        <div className={styles.pros}>
            <div className={styles._pros}>
                <img src="../../images/pros.png" alt="" />
                <h1>Pros</h1>
            </div>
            <ul>
              {car.pros.map((pros) => (
                <li key={pros}>✔️ {pros}</li>
              ))}
            </ul>
        </div>
        <div className={styles.cons}>
            <div className={styles._cons}>
                <img src="../../images/cons.png" alt="" />
                <h1>Cons</h1>
            </div>
            <ul>
              {car.cons.map((cons) => (
                <li key={cons}>❌ {cons}</li>
              ))}
            </ul>          

        </div>
      </div>
    </div>
  );
};

export default CarDetails;
