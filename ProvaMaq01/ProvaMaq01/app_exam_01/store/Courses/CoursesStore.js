import { makeAutoObservable } from "mobx";
import apiLocal from "../../service/api/apiLocal";

class CoursesStore {
   baseApi = "cursos";     
   courses = [];

  constructor() {
    makeAutoObservable(this);
  }

  getCourses() {
    apiLocal
      .get(this.baseApi)
      .then((response) => {                               
          this.courses= response.data
          console.log("Cursos Carregados", this.courses)
      })
      .catch((err) => {
        console.error("ops! ocorreu um erro" + err);        
      });
  };
}

const coursesStore = new CoursesStore();
export default coursesStore;