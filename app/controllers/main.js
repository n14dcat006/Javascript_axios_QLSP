import Api from "./../services/api.js";
import Product from "./../models/product.js";
const api = new Api();
function getId(id) {
  return document.getElementById(id);
}
function fetchListProduct() {
  const promise = api.getListProductAPI();
  promise
    .then(function (result) {
      renderListProduct(result.data);
    })
    .catch(function (error) {
      console.log(error);
    });
}

function renderListProduct(data) {
  let content = "";
  data.forEach(function (product, i) {
    content += `
    <tr>
    <td>${i + 1}</td>
    <td>${product.name}</td>
    <td>${product.price}</td>
    <td>
    <img src="${product.image}" width="50"/>
    </td>
    <td>${product.description}</td>
    <td>
    <button class="btn btn-info" data-toggle="modal" data-target="#myModal" onclick="handleEdit('${product.id}')">Edit</button>
      <button class ="btn btn-danger" onclick="handleDel('${product.id}')">Del</button>
    </td>
    </tr>
    `;
  });
  document.getElementById("tblDanhSachSP").innerHTML = content;
}
/**
 * edit product
 * */
function handleEdit(id) {
  //cập nhật tiêu đề
  document.getElementsByClassName("modal-title")[0].innerHTML =
    "Cập nhật sản phẩm";
  //thêm nút edit
  const btnUpdate = `<button class="btn btn-success" onclick="handleUpdate(${id})">Update</button>`;
  document.getElementsByClassName("modal-footer")[0].innerHTML = btnUpdate;
  const promise = api.getProductByIdApi(id);
  promise
    .then(function (result) {
      const product = result.data;
      //dom tới thẻ input => populate product ra
      getId("TenSP").value = product.name;
      getId("GiaSP").value = product.price;
      getId("HinhSP").value = product.image;
      getId("MoTa").value = product.description;
    })
    .catch(function (error) {
      console.log(error);
    });
}
window.handleEdit = handleEdit;
/**
 * Update product
 */
function handleUpdate(id) {
  const product = getInfoProduct(id);
  const promise = api.updateProductApi(product);
  promise
    .then(function (result) {
      alert(`Update success: ${result.data.name}`);
      fetchListProduct();
      document.getElementsByClassName("close")[0].click();
    })
    .catch(function (error) {
      console.log(error);
    });
}
window.handleUpdate = handleUpdate;
/**
 *
 * Delete product
 */
function handleDel(id) {
  const promise = api.deleteProductApi(id);
  promise
    .then(function (result) {
      alert(`Delete succes: ${result.data.name}`);
      fetchListProduct();
    })
    .catch(function (error) {
      console.log(error);
    });
}
window.handleDel = handleDel;
fetchListProduct();
/**
 * Thêm mới => mở Modal
 * - update title
 * - create "Add" button
 */
getId("btnThemSP").onclick = function () {
  document.getElementsByClassName("modal-title")[0].innerHTML = "Add product";
  const btnAdd = `<button class="btn btn-success" onclick="handleAdd()">Add</button>`;
  document.getElementsByClassName("modal-footer")[0].innerHTML = btnAdd;
};
function getInfoProduct(id) {
  //dom tới các thẻ input lấy value
  const name = getId("TenSP").value;
  const price = getId("GiaSP").value;
  const image = getId("HinhSP").value;
  const description = getId("MoTa").value;

  //tạo đối tượng product từ lớp đối tượng Product
  //id = "" vì khi thêm mới, server (MockAPI) sẽ tự sinh id
  const product = new Product(id, name, price, image, description);

  //trả về product
  return product;
}
function handleAdd() {
  const product = getInfoProduct("");
  const promise = api.addProductAPI(product);
  promise
    .then(function (result) {
      console.log(result.data);
      //gọi lại hàm fetchListProduct
      fetchListProduct();
      //close modal
      document.getElementsByClassName("close")[0].click();
    })
    .catch(function (error) {
      console.log(error);
    });
}
window.handleAdd = handleAdd;
