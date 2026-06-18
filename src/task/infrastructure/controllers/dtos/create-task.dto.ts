import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateTaskDto {

    @ApiProperty({
            description: "Titulo de la Tarea",
            example: "This is a description",
            required: false
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(100)
    title!: string;
    
    @ApiProperty({
            description: "Titulo de la Tarea",
            example: "This is a description",
            required: false
    })
    
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(200)
    description!: string;
}

