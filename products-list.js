var products=[];
displayProduct();
function addingProduct(){
    var productName = document.getElementById("productName").value;
    products.push(productName);
    document.getElementById("productName").value = "";
    displayProduct();
}
function editProducts(index){
    if(confirm("Are you sure to edit this product ?")){
        products[index] = prompt("Enter new product name");
        displayProduct();
    }
}
function deleteProducts(index){
    if(confirm("Are you sure to delete this product ?")){
        products.splice(index, 1);
        displayProduct();
    }
}
function displayProduct(){
    let displayScreen= '';
    for(let i=0;i<products.length;i++){
        displayScreen +=`<tr>
            <td>${products[i]}</td>
            <td><button onclick="editProducts(${i})">Edit</button></td>
            <td><button onclick="deleteProducts(${i})">Delete</button></td>
            </tr>`;
    }
    productList.innerHTML = `<table>
      <tr>
        <th>Product Name</th>
        <th></th>
        <th>${products.length} products</th>
      </tr>
      <!-- begin content -->
      ${displayScreen}
      <!-- end content -->
    </table>`;
}