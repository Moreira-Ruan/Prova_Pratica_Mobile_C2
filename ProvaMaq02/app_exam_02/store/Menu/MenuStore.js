import { makeAutoObservable } from "mobx";
import apiLocal from "../../service/api/apiLocal";

class MenuStore {
   baseApi = "menu";     
   menu = [];

  constructor() {
    makeAutoObservable(this);
  }

  getMenu() {
    apiLocal
      .get(this.baseApi)
      .then((response) => {                              
        this.menu= response.data
        console.log("Menu carregado com sucesso", this.menu);
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);        
      });
  };
}

const menuStore = new MenuStore();
export default menuStore;