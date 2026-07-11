import React from 'react'
import NavigationBar from './NavigationBar'

const AddPet = () => {
  return (
    <div>
        <NavigationBar />
    <div className="container">
        <div className="row">
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">


            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Pet ID</label>
                <input type="text" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Pet Name</label>
                <input type="text" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Species</label>
                <input type="text" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Breed</label>
                <input type="text" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Age</label>
                <input type="text" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Gender</label>
                <select name="" id="" className="form-control">
                    <option value="">Female</option>
                    <option value="">Male</option>
                    <option value="">Other</option>
                </select>

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                 <label htmlFor="" className="form-labe">Vaccinated</label>
                <label>Vaccinated</label><br />

<input type="radio" name="vaccinated" value="Yes" /> Yes
<input type="radio" name="vaccinated" value="No" className="ms-3" /> No

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Adoption Fee</label>
                <input type="date" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-labe">Image URL</label>
                <input type="text" className="form-control" />

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <label htmlFor="" className="form-label">Description</label>
                <textarea name="" id="" className="form-control"></textarea>

                </div>
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <button className="btn btn-success">Add Pet</button>

                </div>
            </div>

            </div>
        </div>
    </div>

    </div>
  )
}

export default AddPet