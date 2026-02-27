
// Se obtienen los elementos del DOM que se van a utilizar.
const loadBtn = document.getElementById("loadBtn");
const container = document.getElementById("inventory-container");
const statusText = document.getElementById("status");



    // Función: getProducts()

    // Esta función simula una petición a un servidor.
    // Devuelve una Promesa que tarda 2 segundos en responder.
    // Después del tiempo de espera, retorna un arreglo de productos.

function getProducts() {
    return new Promise((resolve, reject) => {

        statusText.textContent = "Descargando productos...";

        // Simulación de descarga.
        setTimeout(() => {

            const products = [ 
                { id: 101, name: "mAcBook PrO", price: 2500, inStock: true }, 
                { id: 102, name: "iPhOnE 15", price: 1200, inStock: false }, 
                { id: 103, name: "AiRpOds mAx", price: 500, inStock: true }, 
                { id: 104, name: "iPaD AiR", price: 800, inStock: true }, 
                { id: 105, name: "ApPle WaTcH", price: 400, inStock: false } 
            ];

            resolve(products);

        }, 2000);
    });
}
    // Función: initInventory()

    // Es una función asíncrona.
    // Se encarga de:

    // 1. Llamar a getProducts() usando await.
    // 2. Manejar errores con try/catch.
    // 3. Normalizar los datos con map().
    // 4. Insertar los productos en el DOM con forEach().

async function initInventory() {

    try {

        // Limpia el contenedor antes de cargar nuevamente.
        container.innerHTML = "";

        // Espera la respuesta de la promesa.
        const products = await getProducts();

        statusText.textContent = "Inventario cargado";
      
            // Se usa map() para:
            // - Corregir mayúsculas y minúsculas.
            // - Aplicar impuesto del 15%.
            // - Crear un nuevo arreglo con los datos modificados.
        
        const normalizedProducts = products.map((product) => {

            const fixedName = product.name.toLowerCase();
            const newPrice = product.price * 1.15;//Descuento aplicado 

            return {
                id: product.id,
                name: fixedName,
                price: newPrice,
                inStock: product.inStock
            };
        });
    
            // Se usa forEach() para recorrer el arreglo.
            // y crear las tarjetas en el DOM.
        
        normalizedProducts.forEach((product) => {

            let card = document.createElement("div");
            let title = document.createElement("h3");
            let price = document.createElement("p");
            let stock = document.createElement("p");
            let button = document.createElement("button");

            title.textContent = product.name;
            price.textContent = "Precio con impuesto: $" + product.price;
            stock.textContent = product.inStock ? "Disponible" : "Agotado";
            button.textContent = "Comprar";

            // Si el producto no tiene stock, se desactiva el botón.
            if (!product.inStock) {
                button.disabled = true;
                card.style.backgroundColor = "#f8d7da";
            }
   
            // Evento del botón Comprar.
            // Cuando se hace click:
            // - Se cambia el estado del objeto (inStock = false).
            // - Se actualiza el texto.
            // - Se desactiva el botón.
            // - Se cambia el color de la tarjeta.
            
            button.addEventListener("click", () => {

                product.inStock = false;

                stock.textContent = "Agotado";
                button.disabled = true;
                card.style.backgroundColor = "#d4edda";

                price.textContent = "Comprado";
            });

            card.appendChild(title);
            card.appendChild(price);
            card.appendChild(stock);
            card.appendChild(button);

            container.appendChild(card);

        });

    } catch (error) {

        // Manejo de error si la promesa falla.
        console.error("Error cargando inventario:", error);
        statusText.textContent = "Error al cargar inventario";

    } finally {

        // Se ejecuta siempre, haya o no haya error.
        console.log("Proceso finalizado");
    }
}


// Evento para ejecutar la función principal al hacer click.
loadBtn.addEventListener("click", initInventory);