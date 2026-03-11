exports.validarFecha = (fechaTexto) => {

  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(fechaTexto)) return false;

  const fecha = new Date(fechaTexto);
  if (isNaN(fecha.getTime())) return false;

  const hoy = new Date();
  hoy.setHours(0,0,0,0);

  return fecha >= hoy;
};

exports.esSaludo = (text) => {
  return ["hola", "informacion", "información", "servicio", "servicios"].some(
    p => text.includes(p)
  );
};