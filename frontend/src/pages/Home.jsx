import React, { useState } from "react";
import axios from "axios";

const initialForm = {
  tipoTutor: "",
  curp: "",
  nombre: "",
  apellidoPaterno: "",
  apellidoMaterno: "",
  sexo: "",
  fechaNacimiento: "",
};

function Home() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [encontrado, setEncontrado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Si cambia el tipo de tutor, se reinicia todo
    if (name === "tipoTutor") {
      setForm({ ...initialForm, tipoTutor: value });
      setEncontrado(false);
      setError("");
      setSuccess("");
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: name === "curp" ? value.toUpperCase() : value,
    }));
  };

  const handleBuscar = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    setEncontrado(false);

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
      setEncontrado(true);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Error al buscar la CURP");
      } else {
        setError("Error de conexión con el servidor");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!mostrarFormulario) return; // evita enviar con Enter antes de buscar

    setLoading(true);
    setError("");
    setSuccess("");

    const payload = {
      curp: form.curp,
      nombre: form.nombre,
      primer_apellido: form.apellidoPaterno,
      segundo_apellido: form.apellidoMaterno,
      sexo: form.sexo,
      fecha_nacimiento: form.fechaNacimiento,
    };

    try {
      const response =
        form.tipoTutor === "existente"
          ? await axios.put("http://localhost:8000/api/curp/actualizar", payload)
          : await axios.post("http://localhost:8000/api/curp/crear", payload);

      setSuccess(response.data.message);
    } catch (err) {
      if (err.response?.status === 422) {
        const errores = Object.values(err.response.data.errors).flat();
        setError(errores.join(" | "));
      } else if (err.response) {
        setError(err.response.data.message || "Error al guardar");
      } else {
        setError("Error de conexión con el servidor");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async () => {
    const confirmar = window.confirm(
      `¿Seguro que deseas eliminar al tutor con CURP ${form.curp}? Esta acción no se puede deshacer.`
    );
    if (!confirmar) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await axios.delete(
        `http://localhost:8000/api/curp/eliminar/${form.curp}`
      );

      // Vuelve a la barra de búsqueda, listo para otra CURP
      setForm({ ...initialForm, tipoTutor: "existente" });
      setEncontrado(false);
      setSuccess(response.data.message);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Error al eliminar");
      } else {
        setError("Error de conexión con el servidor");
      }
    } finally {
      setLoading(false);
    }
  };

  // Nuevo: formulario vacío. Existente: solo después de encontrar la CURP.
  const mostrarFormulario =
    form.tipoTutor === "nuevo" || (form.tipoTutor === "existente" && encontrado);

  return (
    <main className="container m-3">
      <h4 className="text-center fw-bold font-semibold mb-2">
        Alta de tutores de la universidad metropolitana de saberes
      </h4>
      <hr className="mb-10" />

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-lg">
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <p className="text-muted small mb-4">
                    Capture los datos correspondientes.
                  </p>
                  <div className="row text-center">
                    <div className="col mb-2">
                      <label className="form-label fw-bold">Tipo de tutor</label>
                      <div className="d-flex justify-content-center flex-wrap mt-2 gap-4">
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tipoTutor"
                            value="existente"
                            checked={form.tipoTutor === "existente"}
                            onChange={handleChange}
                            required
                          />
                          Existente
                        </label>
                        <label className="d-flex align-items-center gap-1">
                          <input
                            type="radio"
                            name="tipoTutor"
                            value="nuevo"
                            checked={form.tipoTutor === "nuevo"}
                            onChange={handleChange}
                            required
                          />
                          Nuevo
                        </label>
                      </div>

                      {/* Barra de búsqueda: solo para "existente" */}
                      {form.tipoTutor === "existente" && (
                        <div className="CURP-showCURPInput">
                          <div className="row mb-4 justify-content-md-center">
                            <div className="col-12 text-center d-flex flex-column justify-content-center align-items-center gap-2 mt-3">
                              <input
                                className="form-control border border-dark shadow"
                                type="text"
                                name="curp"
                                value={form.curp}
                                onChange={handleChange}
                                placeholder="Ingresa la CURP del tutor"
                                minLength={18}
                                maxLength={18}
                                pattern="[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}"
                                readOnly={encontrado}
                                required
                              />
                              <button
                                className="btnCurp btn btn-primary btn-sm"
                                type="button"
                                onClick={handleBuscar}
                                disabled={loading || encontrado}
                              >
                                {loading ? "Buscando..." : "Buscar CURP"}
                              </button>
                            </div>
                          </div>
                          {!encontrado && error && <p style={{ color: "red" }}>{error}</p>}
                          {!encontrado && success && <p style={{ color: "green" }}>{success}</p>}
                        </div>
                      )}
                    </div>

                    {/* Formulario: "nuevo" siempre, "existente" solo si se encontró */}
                    {mostrarFormulario && (
                      <div>
                        {/* CURP manual: solo para "nuevo" */}
                        {form.tipoTutor === "nuevo" && (
                          <div className="row mb-4 justify-content-md-center">
                            <div className="col-12 text-center">
                              <label className="d-block" htmlFor="curpNuevo">CURP</label>
                              <input
                                id="curpNuevo"
                                className="form-control border border-dark shadow"
                                type="text"
                                name="curp"
                                value={form.curp}
                                onChange={handleChange}
                                placeholder="CURP"
                                minLength={18}
                                maxLength={18}
                                pattern="[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}"
                                required
                              />
                            </div>
                          </div>
                        )}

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
                            <label>Género</label>
                            <div className="d-flex justify-content-center gap-4">
                              <label className="d-flex align-items-center gap-1" htmlFor="male">
                                <input
                                  id="male"
                                  type="radio"
                                  name="sexo"
                                  value="H"
                                  checked={form.sexo === "H"}
                                  onChange={handleChange}
                                  required
                                />
                                Masculino
                              </label>
                              <label className="d-flex align-items-center gap-1" htmlFor="female">
                                <input
                                  id="female"
                                  type="radio"
                                  name="sexo"
                                  value="M"
                                  checked={form.sexo === "M"}
                                  onChange={handleChange}
                                  required
                                />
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

                        {error && <p style={{ color: "red" }}>{error}</p>}
                        {success && <p style={{ color: "green" }}>{success}</p>}

                        <div className="d-flex justify-content-center gap-2 mt-2">
                          <button
                            type="submit"
                            className="btn btn-success"
                            disabled={loading}
                          >
                            {loading
                              ? "Guardando..."
                              : form.tipoTutor === "nuevo"
                              ? "Guardar"
                              : "Actualizar"}
                          </button>

                          {form.tipoTutor === "existente" && (
                            <button
                              type="button"
                              className="btn btn-danger"
                              onClick={handleEliminar}
                              disabled={loading}
                            >
                              Eliminar
                            </button>
                          )}
                        </div>

                      </div>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;