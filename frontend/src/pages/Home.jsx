import React, {useState} from 'react'

function Home() {
  return (
    <main className="container m-3">
      <h4 className="text-center fw-bold font-semibold mb-2">
        Alta de tutores de la universidad metropolitana de saberes
      </h4>
      <hr className="mb-10" />

      <div className= "container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-lg" >
              <div className="card-body">
                <form>
                  <p className="text-muted small mb-4">
                    Capture los datos correspondientes.
                  </p>
                  <div className="row text-center">
                    <div className="col mb-2">
                      <label className="form-label fw-bold">
                        Tipo de tutor
                      </label>
                      <div className="d-flex justify-content-center flex-wrap mt-2 gap-4">
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tutorType"
                            value="nacional"
                            required
                          />
                          Nacional
                        </label>
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tutorType"
                            value="extranjero_con_curp"
                            required
                          />
                          Extranjero con CURP
                        </label>
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tutorType"
                            value="extranjero_sin_curp"
                            required
                          />
                          Extranjero sin CURP
                        </label>
                      </div>
                      <div className="CURP-showCURPInput">
                        <div className="row mb-4 justify-content-md-center">
                          <div className="col-12 text-center d-flex justify-content-center align-items-center gap-2 mt-3">
                            <input className="curpInput border border-dark shadow"
                            type="text"
                            name="curp"
                            placeholder="Ingresa la CURP del tutor"
                            minlength="18"
                            maxlength="18"
                            pattern = "[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}"
                            required
                            />
                            <button className="btnCurp btn btn-primary btn-sm" type="button">
                              BUSCAR CURP
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>
  )
}

export default Home