document.addEventListener('DOMContentLoaded', ()=> {
    cargarCategorias();

    document.getElementById('categorias').addEventListener('change', (e) => {
        const categoriaSeleccionada = e.target.value
        cargarProductos(categoriaSeleccionada)
    })
});

function cargarCategorias() {
    const listaCategorias = document.getElementById('categorias')
    fetch('https://dummyjson.com/recipes/tags')
        .then(respuesta => respuesta.json())
        .then(categorias =>{
            categorias.forEach(categoria => {
                listaCategorias.appendChild(new Option(categoria, categoria));
            });
            cargarProductos(categorias[0]);
        })
}

function cargarProductos(categoria) {
    const listaProductos = document.getElementById('listaProductos');
    fetch(`https://dummyjson.com/recipes/tag/${categoria}`)
        .then(respuesta=> respuesta.json())
        .then(recetas => {
            listaProductos.innerHTML ='';
            recetas.recipes.forEach(receta => {
                const tarjetaProducto = document.createElement('div');
                tarjetaProducto.classList.add('card'); //Agregamos clases al elemento HTML
                
                let ingredientes= '';
                let instrucciones= '';

                receta.ingredients.forEach(ing => {
                    ingredientes+= `<li>${ing}</li>`;
                });

                receta.instructions.forEach(ins => {
                    instrucciones+= `<li>${ins}</li>`;
                });
                tarjetaProducto.innerHTML= `
                
                <div class="background">
                <img src = "${receta.image}" alt = "${receta.name}" />
                
                </div>
                <h4>Dificulty: ${receta.difficulty}</h4>
                <div class="card-content">
                <h3 class="card-text-title">${receta.name}</h3>
                <hr>
                <p><strong>Ingredientes:</strong></p>
                <ul>${ingredientes}</ul>
                <hr>
                <p><strong>Instrucciones:</strong></p>
                <ol>${instrucciones}</ol>
                </div>
                `;
                listaProductos.appendChild(tarjetaProducto);
            });
        })
}