import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'
import axios from 'axios'

const ViewAll = () => {

    const[data,changData]=useState(

        [

            
        ]

    )
    const fetchData = () => {

        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json").then(

            (response) => {

                changData(response.data)

            }

        ).catch()

    }
    useEffect(

        () => {

            fetchData()

        },[]

    )
  return (
    <div>
        <NavigationBar />
<div className="container">
    <div className="row g-3">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

        <div className="row g-3">
           

           {data.map(
            (value,index) => {
                 
                return( 
                    
                    <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                    
                    <div class="card h-100">
  <img src={value.image} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{value.petId}</h5>
    <p class="card-text">{value.petName}</p>
    <p class="card-text">{value.species}</p>
    <p class="card-text">{value.breed}</p>
    <p class="card-text">{value.age}</p>
    <p class="card-text">{value.gender}</p>
    <p class="card-text">{value.vaccinated}</p>
    <p class="card-text">{value.adoptionFee}</p>
    <p class="card-text">{value.description}</p>
    
  </div>
</div>
</div>)


            }
           )}

            
           
        </div>

        </div>
    </div>
</div>


    </div>
  )
}

export default ViewAll