let productos = [];

function guardarProducto(){

    let codigo = document.getElementById("codigo").value.trim();
    let nombre = document.getElementById("nombre").value.trim();
    let categoria = document.getElementById("categoria").value.trim();
    let precio = document.getElementById("precio").value.trim();
    let cantidad = document.getElementById("cantidad").value.trim();

    if(
        codigo === "" ||
        nombre === "" ||
        categoria === "" ||
        precio === "" ||
        cantidad === ""
    ){
        alert("Debe completar todos los campos.");
        return;
    }

    let producto = {
        codigo,
        nombre,
        categoria,
        precio,
        cantidad
    };

    productos.push(producto);

    mostrarProductos();

    alert("Producto registrado correctamente.");

    limpiarFormulario();
}

function mostrarProductos(){

    let tabla = document.getElementById("tablaProductos");

    tabla.innerHTML = "";

    productos.forEach(producto => {

        tabla.innerHTML += `
            <tr>
                <td>${producto.codigo}</td>
                <td>${producto.nombre}</td>
                <td>${producto.categoria}</td>
                <td>₡${producto.precio}</td>
                <td>${producto.cantidad}</td>
            </tr>
        `;
    });
}

function buscarProducto(){

    let codigoBuscar = prompt("Ingrese el código del producto:");

    if(codigoBuscar === null){
        return;
    }

    let productoEncontrado = productos.find(
        producto => producto.codigo === codigoBuscar
    );

    if(productoEncontrado){

        alert(
            "Producto encontrado\n\n" +
            "Código: " + productoEncontrado.codigo +
            "\nNombre: " + productoEncontrado.nombre +
            "\nCategoría: " + productoEncontrado.categoria +
            "\nPrecio: ₡" + productoEncontrado.precio +
            "\nCantidad: " + productoEncontrado.cantidad
        );

    }else{

        alert("Producto no encontrado.");

    }
}

function limpiarFormulario(){

    document.getElementById("codigo").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("cantidad").value = "";

}