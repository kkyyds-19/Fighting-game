import { _decorator, Component, EventKeyboard, EventTouch, Input, input, KeyCode, Node, UITransform, Vec2 } from 'cc';
import DataManager from '../../Global/DataManager';
import { InputTypeEnum } from '../../Enum/Enum';
import { IActor, IActorMove } from '../../Common';
const { ccclass, property } = _decorator;

@ccclass('ActorManager')
export class ActorManager extends Component {
    init(data: IActor) {}

    update(dt) {
        if (DataManager.Instance.jm.input.length()) {
            const { x, y } = DataManager.Instance.jm.input;
            DataManager.Instance.applyInput({
                id: 1,
                type: InputTypeEnum.ActorMove,
                direction: {
                    x,
                    y,
                },
                dt,
            });
            console.log(
                DataManager.Instance.state.actors[0].position.x,
                DataManager.Instance.state.actors[0].position.y
            );
        }
    }
    render(data: IActor) {
        this.node.setPosition(data.position.x, data.position.y);
    }

    applyInput(input: IActorMove) {}
}
