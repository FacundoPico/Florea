const {
  listarProductos,
  crearProducto,
  traerProductoPorId,
  modificarProductoPorId,
  eliminarProductoPorId,
} = require("./producto.service");

const traerproductos = async (req, res) => {
  try {
    const pagina = Number(req.query.pagina) || 1;
    const tipo = req.query.tipo;

    const resultado = await listarProductos(pagina, tipo);

    res.json(resultado);
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al listar",
      error: error.message,
    });
  }
};

const crearprod = async (req, res) => {
  try {
    const { nombre, tipo, precio, stock, descripcion } = req.body;

    const imagen = `http://localhost:3000/imagenes/${req.file.filename}`;

    const productoCreado = await crearProducto({
      nombre,
      tipo,
      precio,
      stock,
      descripcion,
      imagen,
    });

    return res.status(201).json({
      ok: true,
      mensaje: "Producto creado",
      producto: productoCreado,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: "Error al crear el producto",
      error: error.message,
    });
  }
};

const traerprodporid = async (req, res) => {
  try {
    const producto = await traerProductoPorId(req.params.id);

    if (!producto) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado",
      });
    }

    res.json(producto);
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al traer el producto por id",
      error: error.message,
    });
  }
};

const modficarprodporid = async (req, res) => {
  try {
    const { nombre, tipo, precio, stock, descripcion } = req.body;
    const { id } = req.params;

    let datosAModificar = {};

    if (nombre !== undefined) {
      datosAModificar.nombre = nombre;
    }

    if (tipo !== undefined) {
      datosAModificar.tipo = tipo;
    }

    if (precio !== undefined) {
      datosAModificar.precio = precio;
    }

    if (stock !== undefined) {
      datosAModificar.stock = stock;
    }

    if (descripcion !== undefined) {
      datosAModificar.descripcion = descripcion;
    }

    if (req.file) {
      datosAModificar.imagen = `http://localhost:3000/imagenes/${req.file.filename}`;
    }

    const modificado = await modificarProductoPorId(id, datosAModificar);

    if (modificado[0] === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado",
      });
    }

    res.status(200).json({
      ok: true,
      mensaje: "Producto modificado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al modificar producto por id",
      error: error.message,
    });
  }
};

const eliminarprodporid = async (req, res) => {
  try {
    const eliminado = await eliminarProductoPorId(req.params.id);

    if (eliminado === 0) {
      return res.status(404).json({
        ok: false,
        mensaje: "Producto no encontrado",
      });
    }

    res.json({
      ok: true,
      mensaje: "Producto eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar producto",
      error: error.message,
    });
  }
};

module.exports = {
  crearprod,
  traerprodporid,
  traerproductos,
  modficarprodporid,
  eliminarprodporid,
};
