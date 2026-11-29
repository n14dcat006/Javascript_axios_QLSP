class Api {
  getListProductAPI() {
    const url = "https://6afc40c5892984c4494b362d.mockapi.io/api/Product";
    /**
     * promise: lời hứa, có 3 trạng thái
     * - pending: chờ
     * - resolve: thực hiện được
     * - reject: từ chối
     */
    const promise = axios({
      url: url,
      method: "GET",
    });

    return promise;
  }
  addProductAPI(product) {
    return axios({
      url: "https://6afc40c5892984c4494b362d.mockapi.io/api/Product",
      method: "POST",
      data: product,
    });
  }
  deleteProductApi(id) {
    return axios({
      url: `https://6afc40c5892984c4494b362d.mockapi.io/api/Product/${id}`,
      method: "DELETE",
    });
  }
  getProductByIdApi(id) {
    return axios({
      url: `https://6afc40c5892984c4494b362d.mockapi.io/api/Product/${id}`,
      method: "GET",
    });
  }
  updateProductApi(product) {
    return axios({
      url: `https://6afc40c5892984c4494b362d.mockapi.io/api/Product/${product.id}`,
      method: "PUT",
      data: product,
    });
  }
}

export default Api;
