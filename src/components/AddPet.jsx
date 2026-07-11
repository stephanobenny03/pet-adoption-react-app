import React from 'react'
import NavBar from './NavBar'

const AddPet = () => {
  return (
    <div>
        <NavBar/>
        <div className="container mt-3 md-3" style={{border:"1px"}}>
            <div className="row">
                <div className="col col-12">
                    <div className="row g-3">
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Pet ID</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Pet Name</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label className="form-label">Species</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Breed</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Age</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label className="form-label">Gender</label>
                            <select className="form-select">
                                <option>Select Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label className="form-label">Vaccinated</label>
                            <select className="form-select">
                                <option>Select Option</option>
                                <option>Yes</option>
                                <option>No</option>
                            </select>
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Adoption Fee</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-6">
                            <label htmlFor="" className="form-label">Image URL</label>
                            <input type="url" className="form-control" />
                        </div>
                        <div className="col col-12">
                            <label htmlFor="" className="form-label">Description</label>
                            <textarea rows="4" className="form-control" />
                        </div>
                        <div className="col col-12">
                            <button className="btn btn-primary">Add Pet</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AddPet
