const estados = new Map();

exports.getEstado = (telefono) => {
  return estados.get(telefono) || { estado: "NEW" };
};

exports.setEstado = (telefono, data) => {
  estados.set(telefono, data);
};