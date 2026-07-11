import { useEffect, useState } from "react";
import NavBar from "./NavBar"
import axios from "axios";

const ViewPets = () => {
    const [data,changeData] = useState([])

    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json")
        .then(
            (response) => {
                changeData(response.data)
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
      <NavBar />

      <div className="container mt-3">
        <div className="row">
          <div className="col-12">
            <div className="row g-3">
              
              {data.map(
                (value,index) => {
                    return (
                        <div className="col-12 col-sm-6 col-md-3 d-flex">
                            <div className="card h-100 w-100">
                            <img
                                src={value.image}
                                className="card-img-top"
                                alt={value.petName}
                                style={{ height: "220px", objectFit: "cover" }}
                            />

                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{value.petName}</h5>

                                <p className="card-text">
                                <strong>Species:</strong> {value.species}
                                </p>

                                <p className="card-text">
                                <strong>Breed:</strong> {value.breed}
                                </p>

                                <p className="card-text">
                                <strong>Age:</strong> {value.age} Years
                                </p>

                                <p className="card-text">
                                <strong>Gender:</strong> {value.gender}
                                </p>

                                <p className="card-text">
                                <strong>Adoption Fee:</strong> ₹{value.adoptionFee}
                                </p>

                                <a href="#" className="btn btn-success mt-auto">
                                Adopt Now
                                </a>
                            </div>
                            </div>
                        </div>
                    )
                }
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPets;