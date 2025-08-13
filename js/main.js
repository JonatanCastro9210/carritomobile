const productos= [
    {
        id: 1,
        nombre: "Iphone 14",
        precio: 363,
    },
    {
        id: 2,
        nombre: "Iphone 15",
        precio: 523,
    },
    {
        id: 3,
        nombre: "Iphone 16",
        precio: 737,   
    },
    {
        id: 4,
        nombre: "Iphone 16 Pro",
        precio: 999,
    },
    {
        id: 5,
        nombre: "Iphone 16 Pro Max",
        precio: 1199,
    },
]
let productsContainer = document.getElementById("products-container")
let cartProducts = []

function renderProductos(productsArray) {
    productsArray.forEach(producto => {
        const card= document.createElement("div")
        card.innerHTML = `<h3>${producto.nombre}</h3>
                          <p>${producto.precio}</p>
                          <button class="productoAgregar" id="${producto.id}">Agregar al carrito</button>`
        productsContainer.appendChild(card)                          
    })
    agregarAlCarrito()
}
renderProductos(productos)

function agregarAlCarrito() {
    addButton = document.querySelectorAll(".productoAgregar")
    addButton.forEach(button => {
        button.onclick = (e) => {
            const productId = e.currentTarget.id
            const selectedProduct = productos.find(producto => producto.id == productId)
            
            cartProducts.push(selectedProduct)
            console.log(cartProducts)
            localStorage.setItem("cartProducts", JSON.stringify(cartProducts))
        }
    })
}