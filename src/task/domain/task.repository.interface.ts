//   !  Dealer (contratador del repositorio)
import { Task } from "./task.entity";

export interface ItaskRepository {
    create(task: Task): Promise<Task>;
    findAll(): Promise<Task[]>;
    findById(id: string): Promise<Task | null>;
    update(task: Task): Promise<Task>;
    delete(id: string): Promise<boolean>;

}


//Token para la inyeccion de dependencias 
export const ItaskRepositoryToken = Symbol('ItaskRepository');


