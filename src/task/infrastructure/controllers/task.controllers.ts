import { CreateTaskUseCase } from "@/task/applitcation/create-task.use-case";
import { DeleteTaskUseCase } from "@/task/applitcation/delete-task.use-case";
import { GetTaskByIdUseCase } from "@/task/applitcation/get-task-by-id.use-case";
import { UpdateTaskUseCase } from "@/task/applitcation/update-task.use-case";
import { ItaskRepositoryToken } from "@/task/domain/task.repository.interface";
import type { ItaskRepository } from "@/task/domain/task.repository.interface";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Inject, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { ApiOperation, ApiParam, ApiRequestTimeoutResponse, ApiResponse, ApiTags } from "@nestjs/swagger";
import { UpdateExpression } from "typescript";
import { CreateTaskDto } from "./dtos/create-task.dto";
import { UpdateTaskDto } from "./dtos/update-task.dto";


@ApiTags("Tasks")
@Controller({path: "tasks", version : '1'})
export class TasksController {

    constructor(
        private readonly createTaskUseCase: CreateTaskUseCase,
        private readonly getTaskByIdUseCase: GetTaskByIdUseCase,
        private readonly updateTaskByUseCase: UpdateTaskUseCase,
        private readonly deleteTaskByUseCase: DeleteTaskUseCase,
        @Inject(ItaskRepositoryToken) 
        private readonly taskRepository: ItaskRepository
    ){}

    @Get()
    @ApiOperation({ summary: 'Listar todas las tareas'})
    async findAll() {
        return this.taskRepository.findAll();
    }
    @Post()
    @ApiOperation({ summary: 'Crear una nueva Tarea'})
    @ApiResponse({ status: HttpStatus.CREATED, description: 'Creada correctamente'})
    async create(@Body() task: CreateTaskDto) {
        return this.createTaskUseCase.execute(task.title, task.description)
        
    }

    @Get(":id")
    @ApiOperation({ summary: "Obtener la tarea por ID"})
    @ApiParam({ name: 'id', description: 'ID de la tarea (UUID)' })
    @ApiResponse({ status: HttpStatus.OK, description: 'Tarea Encontrada'})
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Tarea No Encontrada'})
    async findOne(@Param("id", ParseIntPipe)id: number)  {
        return this.getTaskByIdUseCase.execute(id);
    }

    @Patch(":id")
    @ApiOperation({summary: "Actualiza la tarea por ID"})
    @ApiParam({name: "id",description: "ID de la Tarea(UUID)" })
    async update(@Param("id", ParseIntPipe) id: number, @Body() updateTask: UpdateTaskDto){
        return this.updateTaskByUseCase.execute(id, updateTask);
    }

    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation ({summary: "Eliminar la tarea por ID"})
    @ApiParam({name: "id",description: "ID de la Tarea(UUID)" })
    @ApiResponse({status: HttpStatus.NO_CONTENT, description: "Tarea Eliminada"})
    async delete(@Param("id", ParseIntPipe) id: number){
        return this.deleteTaskByUseCase.execute(id);
    }
}




