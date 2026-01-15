import { director, Prefab } from 'cc';
import Singleton from '../Base/Singleton';
import { IActorMove, IState } from '../Common/State';
import { JoyStickMananger } from '../UI/JoyStickMananger';
import type { ActorManager } from '../Entity/Actor/ActorManager';
import { EntityTypeEnum } from '../Enum/Enum';

const ACTOR_SPEED = 100;

export default class DataManager extends Singleton {
    [x: string]: any;
    static get Instance() {
        return super.GetInstance<DataManager>();
    }

    jm: JoyStickMananger;
    actorMap: Map<number, ActorManager> = new Map();
    prefabMap: Map<string, Prefab> = new Map();
    state: IState = {
        actors: [
            {
                id: 1,
                type: EntityTypeEnum.Actor1,
                position: {
                    x: 0,
                    y: 0,
                },
                direction: {
                    x: 1,
                    y: 0,
                },
            },
        ],
    };

    applyInput(input: IActorMove) {
        const {
            id,
            dt,
            direction: { x, y },
        } = input;
        const actor = this.state.actors.find((e) => e.id === id);
        actor.direction.x = x;
        actor.direction.y = y;

        actor.position.x += x * dt * ACTOR_SPEED;
        actor.position.y += y * dt * ACTOR_SPEED;
    }
}
