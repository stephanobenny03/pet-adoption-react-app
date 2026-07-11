import React from 'react'
import NavBar from './NavBar'

const DelPet = () => {
  return (
    <div>
        <NavBar/>
        <div className="container mt-3">
            <div className="row">
                <div className="col col-12">
                    <div className="row g-3">
                        <div className="col col-12">
                            <label htmlFor="" className="form-label">Pet ID</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12">
                            <button className="btn btn-danger">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DelPet
