import { Task } from '@/task/domain/task.entity';
import { ItaskRepository } from '@/task/domain/task.repository.interface';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TaskRepositoryImpl implements ItaskRepository {
    update(task: Task): Promise<Task> {
        throw new Error('Method not implemented.');
    }
    delete(id: string): Promise<boolean> {
        throw new Error('Method not implemented.');
    }
    private tasks: Task[] = [];

    async create(task: Task): Promise<Task> {
        this.tasks.push(task);
        return (task);
    }

    async findAll(): Promise<Task[]> {
        return this.tasks;
         
    }
    async findById(id: string): Promise<Task | null> {
        return this.tasks.find(task => task.id === id) || null;
         
    }

}

// nmp i --save class-validator class-transformer