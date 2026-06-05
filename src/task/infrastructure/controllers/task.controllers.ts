import { CreateTaskUseCase } from "@/task/applitcation/create-task.use-case";
import { ItaskRepositoryToken } from "@/task/domain/task.repository.interface";
import type { ItaskRepository } from "@/task/domain/task.repository.interface";
import { Controller, Get, Inject } from "@nestjs/common";

@Controller("tasks")
export class TasksController {

    constructor(
        private readonly createTaskUseCase: CreateTaskUseCase,
        @Inject(ItaskRepositoryToken) private readonly taskRepository: ItaskRepository
    ){}

    @Get()
    async findAll() {
        return this.taskRepository.findAll();
    }
}



