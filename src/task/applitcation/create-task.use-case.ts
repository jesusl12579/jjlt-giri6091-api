// Capa de aplicacion (caso de uso)
import {Inject, Injectable } from "@nestjs/common";
import type { ItaskRepository } from "../domain/task.repository.interface";
import { ItaskRepositoryToken } from "../domain/task.repository.interface";
import { Task } from "../domain/task.entity";

@Injectable()
export class CreateTaskUseCase{
    constructor(
        @Inject(ItaskRepositoryToken)
        private readonly taskRepository: ItaskRepository,
    ){}
    async execute(title:string, description: string): Promise<Task> {
        const crypto = await import('crypto'); // Genera el ID 
        const task = new Task(
            crypto.randomUUID(),
            title,
            description,
            'PENDING', 
            new Date(),

        );
        
        return this.taskRepository.create(task);

    }

   
}

