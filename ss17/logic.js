let product = [
    {id: 1, name: "Kẹo BBB", category: "Thực Phẩm", price: 2000, quantity: 200, Describe: ""},
    {id: 2, name: "Kẹo BBB", category: "Điện Tử", price: 2000, quantity: 200, Describe: ""},
    {id: 3, name: "Kẹo BBB", category: "Thời Trang", price: 2000, quantity: 200, Describe: ""},
];
let idUpdate = null;
let nextId = 4;
let formTitle = document.getElementById("formTitle")
let form = document.querySelector("#productForm")
let nameInput = document.getElementById("productName")
let categoryChoice = document.getElementById("productCategory")
let price = document.getElementById("productPrice")
let quantityInput = document.querySelector(".productQuantity")
let describe = document.getElementById("productDescription")
let btnSubmit = document.querySelector("#submitBtn")
let btnCancel = document.querySelector("#cancelBtn")
let btnClear = document.querySelector("#clearAllBtn")

let tbodyProduct = document.getElementById("productTableBody")
let searchInput = document.getElementById("searchInput")
let fillterProduct = document.getElementById("filterCategory")

let totalProduct = document.getElementById("totalProduct")
let totalValue = document.getElementById("totalValue")
let totalQuantity = document.getElementById("totalQuantity")

let init = () => {
    renderProduct ()
}
let formatVND = (price) => {
    return price = price.toLocaleString('it-It', {style : 'currency', currency : 'VND'});
}
let validateForm = () => {
    
}
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = nameInput.value.trim();
    let category = categoryChoice.value.trim();
    let price = Number(priceInput.value);
    let quantity = Number(quantityInput.value);
    let description = descriptionInput.value;
});
let renderProduct = () => {
    let renderProduct = '';

    product.forEach(product => {
        renderProduct += `
        <tr>
                <td>${product.id}</td>
                <td><strong>${product.name}</strong></td>
                <td>${product.quantity}</td>
                <td class="price">23.000&nbsp;₫</td>
                <td class="quantity">12</td>
                <td class="description">Sekiro</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(1)">
                      ✏️ Sửa
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(1)">
                      🗑️ Xóa
                    </button>
                  </div>
                </td>
              </tr>
        `
        tbodyProduct.innerHTML = renderProduct;
    });
}
let updateStat = () => {
    totalProduct.textContent = product.length;

    totalValue.textContent = product.reduce((total, product)=> total + product.price, 0)
    
    totalQuantity.textContent = product.reduce((total, product) => total + product.quantity, 0)
}
init();