import React from 'react'
import Card from '../src/css/Card'
import CarsData from '../Pages/CarsData.js'
import styled from 'styled-components'


function Cars() {



  return (
    
    <div>
      <Wrapper>
      {CarsData.map((car) => (
        <Card key={car.id} car={car}  />
      ))}
    </Wrapper>
    </div>
    
    
  )
}

export default Cars

const Wrapper = styled.div`
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
  justify-content: center;
  padding: 40px;
`;
