import React, {useState } from 'react'
import axios from "axios";



function Home() {
  const [form, setForm]= useState({
    tipoTutor: "",
    curp: "",
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    sexo: "",
    fechaNacimiento: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({...prev,[name]: name === "curp" ? value.toUpperCase(): value}));
  }

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleBuscar = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:8000/api/curp/buscar", {
        curp: form.curp,
      });
      const data = response.data.data;

      setForm((prev) => ({
        ...prev,
        nombre: data.nombre,
        apellidoPaterno: data.primer_apellido,
        apellidoMaterno: data.segundo_apellido,
        sexo: data.sexo,
        fechaNacimiento: data.fecha_nacimiento,
      }));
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

  const handleActualizar = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.put("http://localhost:8000/api/curp/actualizar", {
        curp: form.curp,
        nombre: form.nombre,
        primer_apellido: form.apellidoPaterno,
        segundo_apellido: form.apellidoMaterno,
        sexo: form.sexo,
        fecha_nacimiento: form.fechaNacimiento,
      });

      setSuccess(response.data.message);
    } catch (err) {
      if (err.response?.status === 422) {
        const errores = Object.values(err.response.data.errors).flat();
        setError(errores.join(" | "));
      } else if (err.response) {
        setError(err.response.data.message || "Error al actualizar");
      } else {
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
                <form onSubmit={handleActualizar}>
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
                            name="tipoTutor"
                            value="nacional"
                            checked={form.tipoTutor === "nacional"}
                            onChange={handleChange}
                            required
                          />
                          Nacional
                        </label>
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tipoTutor"
                            value="extranjero_con_curp"
                            checked={form.tipoTutor === "extranjero_con_curp"}
                            onChange={handleChange}
                            required
                          />
                          Extranjero con CURP
                        </label>
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tipoTutor"
                            value="extranjero_sin_curp"
                            checked={form.tipoTutor === "extranjero_sin_curp"}
                            onChange={handleChange}
                            required
                          />
                          Extranjero sin CURP
                        </label>
                      </div>
                      <div className="CURP-showCURPInput">
                        <div className="row mb-4 justify-content-md-center">
                          <div className="col-12 text-center d-flex  flex-column justify-content-center align-items-center gap-2 mt-3">
                            <input className="form-control border border-dark shadow"
                            type="text" 
                            name="curp"
                            value={form.curp}
                            onChange={handleChange}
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
                            name="nombre"
                            minLength={2}
                            placeholder="Nombre(s)"
                            value={form.nombre}
                            onChange={handleChange}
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
                            name="apellidoPaterno"
                            placeholder="Apellido paterno"
                            value={form.apellidoPaterno}
                            onChange={handleChange}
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
                            name="apellidoMaterno"
                            placeholder="Apellido materno"
                            value={form.apellidoMaterno}
                            onChange={handleChange}
                            required
                          />
                        </div>   
                      </div>
                      <div className="row mb-4 justify-content-md-center">
                        <div className="col-12 text-center">
                          <label>Genero</label>
                          <div className="d-flex justify-content-center gap-4">
                            <label className="d-flex align-items-center gap-1" htmlFor="male">
                              <input id="male" type="radio" name="sexo" value="H"
                                checked={form.sexo === "H"} onChange={handleChange} required />
                              Masculino
                            </label>
                            <label className="d-flex align-items-center gap-1" htmlFor="female">
                              <input id="female" type="radio" name="sexo" value="M" 
                                checked={form.sexo === "M"} onChange={handleChange} required />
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
                            name="fechaNacimiento"
                            value={form.fechaNacimiento}
                            onChange={handleChange}
                            required
                          />
                        </div>   
                      </div>       
                    {/* TODO: revisar y cambiar */}
                      {error && <p style={{ color: "red" }}>{error}</p>}
                      {success && <p style={{ color: "green" }}>{success}</p>}

                      <button type="submit" className="btn btn-success mt-2" disabled={loading}>
                        {loading ? "Guardando..." : "Actualizar"}
                      </button>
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