import React from 'react';
import CarsData from '../../Pages/CarsData.js'
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const Card = ({car}) => {

  const navigate = useNavigate();

  return (
    <StyledWrapper>
      <div className="flip-card">
        <div className="flip-card-inner">
          <div className="flip-card-front">
           
                <div key={car.id}>
                    <img src={car.image} alt={car.name}  className="image"  />
                    <div className="data">
                        <h3>{car.name}</h3>
                        <p>PKR {car.price}</p>
                        <p>{car.name} for sale</p>
                    </div>
                </div>

          </div>
          <div className="flip-card-back">
            
                <div key={car.id}>
                    <h3>Name: {car.name}</h3>
                    <h3>Company: {car.company}</h3>
                    <h3>{car.transmission}</h3>
                    <h3>Fuel: {car.fuel}</h3>
                    {car.engine ? (
                        <h3>Engine: {car.engine}</h3>
                        ) : (
                        <h3>Power: {car.power}</h3>
                    )}
                    <button onClick={() => navigate(`/car/${car.id}`)} className='btn' >Details</button>

                </div>

          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}



const StyledWrapper = styled.div`

  .image{
    margin-top:2px;
    height:175.05px;
    width:233.4px;
    border-radius:1rem;
    background-color:white;
  }
  .data h3{
    margin-top:10px;
    margin-bottom:10px;
  }
  .data p{
  font-size:14px;
  margin-top:10px;

    }
  .flip-card {
    background-color: transparent;
    width: 240px;
    height: 300px;
    perspective: 1000px;
    font-family: sans-serif;
  }

  .title {
    font-size: 1.5em;
    font-weight: 900;
    text-align: center;
    margin: 0;
  }

  .flip-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.8s;
    transform-style: preserve-3d;
  }

  .flip-card:hover .flip-card-inner {
    transform: rotateY(180deg);
  }

  .flip-card-front, .flip-card-back {
    box-shadow: 0 8px 14px 0 rgba(0,0,0,0.2);
    position: absolute;
    display: flex;
    flex-direction: column;
    
    width: 100%;
    height: 100%;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    border-radius: 1rem;
  }

  .flip-card-front {
    border: 2px solid white;
    box-shadow: 
    0 0 5px rgba(255, 0, 0, 0.6),
    0 0 10px rgba(255, 0, 0, 0.6),
    0 0 20px rgba(255, 0, 0, 0.6),
    0 0 30px rgba(255, 0, 0, 0.6); 

    color: white;
  }

  .flip-card-back {
    display:flex;
    justify-content:center;
    border: 2px solid white;
    box-shadow:
    0 0 5px #ff1a1a,
    0 0 10px #ff1a1a,
    0 0 20px #ff1a1a,
    0 0 40px rgba(255, 26, 26, 0.8),
    inset 0 0 10px rgba(255, 26, 26, 0.6);
    text-shadow:
    0 0 2px #fff,
    0 0 5px #ff1a1a,
    0 0 10px #ff1a1a,
    0 0 20px #ff1a1a,
    0 0 40px #ff1a1a;
    color: white;
    transform: rotateY(180deg);
  }

  .btn{
    padding: 5px;
    width: 80px;
    border-radius: 25px;
    border: none;
    background-color:black;
    color: white;
    font-size: medium;
    box-shadow: inset 0 0 20px 10px rgba(255, 0, 0, 0.6) ;
    text-shadow:
    0 0 2px #fff,
    0 0 5px #ff1a1a,
    0 0 10px #ff1a1a,
    0 0 20px black,
    0 0 40px #ff1a1a;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;

  }

  .btn:hover{
    box-shadow:0 0 20px 10px rgba(255, 0, 0, 0.6) ;
    transform: scale(1.05);
  }
   
  .flip-card-back h3{
      margin-bottom:10px
  }
  `;

export default Card;
