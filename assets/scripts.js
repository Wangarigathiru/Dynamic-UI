let allproducts = [];
fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    allproducts = data;
    console.log(allproducts);

    displayProducts(data);
    // document.getElementById("loading").style.display = "none";
  })
  .catch((error) => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("error").innerHTML= "failed to load products..";
  });

 // function to loop through the products
    //looping throuugh the products
    function displayProducts(products) {
        document.getElementById("products").innerHTML = "";
        products.forEach(product => {
            document.getElementById("products").innerHTML +=
            `<div class="col-md-4 mb-4">
              <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.title}" />
                <div class="card-body">
                  <h5 class="card-title">${product.title}</h5>
                  <p class="card-text">Price: Ksh ${product.price}</p>
                </div>
              </div>
            </div>`
        })
    }
    
