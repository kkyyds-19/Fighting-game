import {
    _decorator,
    Component,
    EventKeyboard,
    EventTouch,
    Input,
    input,
    instantiate,
    KeyCode,
    Node,
    Prefab,
    UITransform,
    Vec2,
} from 'cc';
import DataManager from '../Global/DataManager';
import { JoyStickMananger } from '../UI/JoyStickMananger';
import { ResourceManager } from '../Global/ResourceManager';
import { ActorManager } from '../Entity/Actor/ActorManager';
import { PrefabPathEnum } from '../Enum';
import { EntityTypeEnum } from '../Enum/Enum';
const { ccclass, property } = _decorator;

@ccclass('BattleManager')
export class BattleManager extends Component {
    private stage: Node;
    private ui: Node;
    private shouldUpdate = false;

    onLoad() {
        this.stage = this.node.getChildByName('Stage');
        this.ui = this.node.getChildByName('UI');
        this.stage.destroyAllChildren();
        DataManager.Instance.jm = this.ui.getComponentInChildren(JoyStickMananger);
    }

    async start() {
        await this.loadRes();
        this.shouldUpdate = true;
    }

    async loadRes() {
        const list = [];
        for (const type in PrefabPathEnum) {
            const p = ResourceManager.Instance.loadRes(PrefabPathEnum[type], Prefab).then((prefab) => {
                DataManager.Instance.prefabMap.set(type as EntityTypeEnum, prefab);
            });
            list.push(p);
        }

        await Promise.all(list);
    }

    update() {
        if (!this.shouldUpdate) {
            return;
        }
        this.render();
    }

    render() {
        this.renderActor();
    }

    async renderActor() {
        for (const data of DataManager.Instance.state.actors) {
            const { id, type } = data;
            let am = DataManager.Instance.actorMap.get(id);
            if (!am) {
                const prefab = DataManager.Instance.prefabMap.get(type);
                const actor = instantiate(prefab);
                actor.setParent(this.stage);
                am = actor.addComponent(ActorManager);
                DataManager.Instance.actorMap.set(data.id, am);
            }
            am.node.setPosition(data.position.x, data.position.y);
        }
    }
}
