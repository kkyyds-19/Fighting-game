import { director } from "cc";
import Singleton from "../Base/Singleton";
import { IState } from "../Common/State";

export default class DataManager extends Singleton {
  static get Instance() {
    return super.GetInstance<DataManager>();
  }

  state :IState = {
    actors:[
      {
        id:1,
        position:{
          x:0,
          y:0
        },
        direction:{
          x:1,
          y:0,

        }
      }
    ]

  }

  applyInput(input){

  }
}
