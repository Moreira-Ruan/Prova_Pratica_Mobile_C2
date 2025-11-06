import { makeAutoObservable } from "mobx";
import apiLocal from "../../service/api/apiLocal";

class BookStore {
   baseApi = "livros";     
   livros = [];

  constructor() {
    makeAutoObservable(this);
  }

  getBooks() {
    apiLocal
      .get(this.baseApi)
      .then((response) => {                        
        this.livros = response.data;
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);        
      });
  };
}

const bookStore = new BookStore();
export default bookStore;