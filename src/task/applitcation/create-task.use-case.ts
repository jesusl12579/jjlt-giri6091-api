// Capa de aplicacion (caso de uso)
import {Inject, Injectable } from "@nestjs/common";
import type { ItaskRepository } from "../domain/task.repository.interface";
import { ItaskRepositoryToken } from "../domain/task.repository.interface";

@Injectable()
export class CreateTaskUseCase{
    constructor(
        @Inject(ItaskRepositoryToken)
        private readonly taskRepository: ItaskRepository,
    ){}
}
