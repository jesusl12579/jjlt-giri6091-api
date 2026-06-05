// ! Entity: Modelo de datos


export class Task  {
    constructor(
        public readonly id: string,
        public title: string,
        public description: string,
        public status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' ,
        public createdAT: Date
    ) {}

    // Logica en la capa de dominio 
    complete() {
        this.status = 'COMPLETED';
    }
} 


