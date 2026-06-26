import {Delete, Module} from "@nestjs/common";
import { TasksController } from "./controllers/task.controllers";
import { CreateTaskUseCase } from "../applitcation/create-task.use-case";
import { ItaskRepositoryToken } from "../domain/task.repository.interface";
import { TaskRepositoryImpl } from "./persistence/task.repository.impl";
import { GetTaskByIdUseCase } from "../applitcation/get-task-by-id.use-case";
import { UpdateTaskUseCase } from "../applitcation/update-task.use-case";
import { DeleteTaskUseCase } from "../applitcation/delete-task.use-case";
import { TaskRepositoryPrismaImpl } from "./persistence/task.repository.prisma.impl";


@Module({
    controllers: [ TasksController ],
    providers: [
        CreateTaskUseCase,
        GetTaskByIdUseCase,
        UpdateTaskUseCase,
        DeleteTaskUseCase,
        {
            provide: ItaskRepositoryToken,
            useClass: TaskRepositoryPrismaImpl
        }
    ],
    exports: [ CreateTaskUseCase ]
})

export class TaskModule {

}