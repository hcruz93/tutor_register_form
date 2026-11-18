import React, {useState, useEffect } from 'react'
import axios from "axios";



function Home() {
  const [curp, setCurp] = useState("");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sexo, setSexo] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");

  useEffect(() => {
  if (resultado?.fecha_nacimiento) {
      setFechaNacimiento(resultado.fecha_nacimiento);
    }
  }, [resultado]);

  useEffect(() => {
    if (resultado?.sexo) {
      setSexo(resultado.sexo);
    }
  }, [resultado]);

  const handleBuscar = async () => {
    setLoading(true);
    setError("");
    setResultado(null);

    try {
      const response = await axios.post("http://localhost:8000/api/curp/buscar", {
        curp: curp,
      });

      setResultado(response.data.data);
    } catch (err) {
      if (err.response) {
        // El servidor respondió con un error (404, 422, etc.)
        console.log("Detalle del error:", err.response.data); // 👈 agrega esto
        setError(err.response.data.message || "Error al buscar la CURP");
      } else {
        // No hubo respuesta del servidor (Laravel apagado, CORS, etc.)
        setError("Error de conexión con el servidor");
      }
    } finally {
      setLoading(false);
    }
  };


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
                            value={curp}
                            onChange={(e) => setCurp(e.target.value.toUpperCase())}
                            placeholder="Ingresa la CURP del tutor"
                            minLength={18}
                            maxLength={18}
                            pattern = "[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}"
                            required
                            />
                            <button className="btnCurp btn btn-primary btn-sm" type="button" onClick={handleBuscar} disabled={loading}>
                              {loading ? "Buscando..." : "Buscar CURP"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label className="d-block" htmlFor="name">Nombre(s)</label>
                          <input
                            id="name"
                            className="form-control border border-dark shadow"
                            type="text"
                            name="nombres"
                            minLength={2}
                            placeholder="Nombre(s)"
                            defaultValue={resultado?.nombre}
                            required
                          />
                        </div>   
                      </div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label className="d-block" htmlFor="fatherLastName">Apellido paterno</label>
                          <input
                            id="fatherLastName"
                            className="form-control border border-dark shadow"
                            type="text"
                            name="apellido_paterno"
                            placeholder="Apellido paterno"
                            defaultValue={resultado?.primer_apellido}
                            required
                          />
                        </div>   
                      </div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label className="d-block" htmlFor="motherLastName">Apellido materno</label>
                          <input
                            id="motherLastName"
                            className="form-control border border-dark shadow"
                            type="text"
                            name="apellido_materno"
                            placeholder="Apellido materno"
                            defaultValue={resultado?.segundo_apellido}
                            required
                          />
                        </div>   
                      </div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label>Genero</label>
                          <div className="d-flex justify-content-center gap-4">
                            <label className="d-flex align-items-center gap-1" htmlFor="male">
                              <input id="male" type="radio" name="genero" value="M"  checked={sexo === "H"} onChange={(e) => setSexo(e.target.value)} required />
                              Masculino
                            </label>
                            <label className="d-flex align-items-center gap-1" htmlFor="female">
                              <input id="female" type="radio" name="genero" value="F" checked={sexo === "M"} onChange={(e) => setSexo(e.target.value)} required />
                              Femenino
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label className="d-block" htmlFor="birthDate">Fecha de nacimiento</label>
                          <input
                            id="birthDate"
                            className="form-control border border-dark shadow"
                            type="date"
                            name="fecha_nacimiento"
                            placeholder="Fecha de nacimiento"
                            value={fechaNacimiento}
                            onChange={(e) => setFechaNacimiento(e.target.value)}
                            required
                          />
                        </div>   
                      </div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label className="d-block" htmlFor="nationality">Nacionalidad</label>
                          <input
                            id="nationality"
                            className="form-control border border-dark shadow"
                            type="text"
                            name="nacionalidad"
                            placeholder="Nacionalidad"
                            defaultValue={resultado?.nacionalidad}
                            required
                          />
                        </div>   
                      </div>
                    {/* TODO: revisar y cambiar */}
                      {error && <p style={{ color: "red" }}>{error}</p>}
                      {resultado && (
                        <div>
                          <p><strong>Nombre:</strong> {resultado.nombre}</p>
                          <p><strong>Primer apellido:</strong> {resultado.primer_apellido}</p>
                          <p><strong>Segundo apellido:</strong> {resultado.segundo_apellido}</p>
                          <p><strong>Fecha de nacimiento:</strong> {resultado.fecha_nacimiento}</p>
                          <p><strong>Sexo:</strong> {resultado.sexo}</p>
                          <p><strong>Entidad de nacimiento:</strong> {resultado.entidad_nacimiento}</p>
                          <p><strong>Nacionalidad:</strong> {resultado.nacionalidad}</p>
                        </div>
                      )}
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