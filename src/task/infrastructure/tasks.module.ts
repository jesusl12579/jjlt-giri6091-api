import {Module} from "@nestjs/common";
import { TasksController } from "./controllers/task.controllers";
import { CreateTaskUseCase } from "../applitcation/create-task.use-case";
import { ItaskRepositoryToken } from "../domain/task.repository.interface";
import { TaskRepositoryImpl } from "./persistence/task.repository.impl";


@Module({
    controllers: [ TasksController ],
    providers: [
        CreateTaskUseCase,
        {
            provide: ItaskRepositoryToken,
            useClass: TaskRepositoryImpl
        }
    ],
    exports: []
})

export class TaskModule {

}