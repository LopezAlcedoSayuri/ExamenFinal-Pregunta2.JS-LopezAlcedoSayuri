let boton = document.getElementById("btnRegistrar");
let ResultadoF = document.getElementById("resultado");

function registrarPedido() {
  let cliente = document.getElementById("cliente").value.trim();
  let producto = document.getElementById("producto").value.trim();
  let cantidad = Number(document.getElementById("cantidad").value);
  let precio = Number(document.getElementById("precio").value);

  try {

    if (cliente == "" || producto == "") {
      throw "El nombre y el producto no pueden estar vacios";
    }

    if (cantidad <= 0 || precio <= 0) {
      throw "La cantidad y el precio deben ser mayores a cero";
    }

    let subtotal = cantidad * precio;
    let igv = subtotal * 0.18;
    let total = subtotal + igv;

    if (total > 200) {
      total = total * 0.90; 
    }

    let pedido = {
      cliente: cliente,
      producto: producto,
      cantidad: cantidad,
      precioUnitario: precio,
      subtotal: subtotal.toFixed(2),
      igv: igv.toFixed(2),
      total: total.toFixed(2)
    };

    ResultadoF.innerHTML =
      "Cliente: " + pedido.cliente + "<br>" +
      "Producto: " + pedido.producto + "<br>" +
      "Subtotal: S/ " + pedido.subtotal + "<br>" +
      "IGV: S/ " + pedido.igv + "<br>" +
      "Total: S/ " + pedido.total;

    console.log(JSON.stringify(pedido, null, 2));

  } catch (error) {
    cajaResultado.innerHTML = "Error: " + error;
    console.log("Error: " + error);
  }
}

boton.addEventListener("click", registrarPedido);