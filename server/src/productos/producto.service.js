const { Producto } = require("../database/relaciones");

const listarProductos = async (pagina = 1, tipo) => {
  const limite = 5;
  const offset = (pagina - 1) * limite;

  let where = { activo: true };

  if (tipo) {
    where.tipo = tipo;
  }

  const resultado = await Producto.findAndCountAll({
    where: where,
    limit: limite,
    offset: offset,
    order: [["nombre", "ASC"]],
  });

  const totalPaginas = Math.ceil(resultado.count / limite);

  return {
    productos: resultado.rows,
    previous: pagina > 1,
    next: pagina < totalPaginas,
    paginaActual: pagina,
    totalPaginas: totalPaginas,
  };
};

const crearProducto = async (datos) => {
  return await Producto.create(datos);
};

const traerProductoPorId = async (id) => {
  return await Producto.findByPk(id);
};

const modificarProductoPorId = async (id, datos) => {
  return await Producto.update(datos, {
    where: { id: id },
  });
};

const eliminarProductoPorId = async (id) => {
  return await Producto.destroy({
    where: { id: id },
  });
};

module.exports = {
  listarProductos,
  crearProducto,
  traerProductoPorId,
  modificarProductoPorId,
  eliminarProductoPorId,
};
