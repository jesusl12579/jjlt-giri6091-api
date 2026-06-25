export class Task {
    constructor(
        public readonly id: number,
        public title: string,
        public description: string,
        public status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED',
        public createdAt: Date   
    ) {}

    complete() {
        this.status = 'COMPLETED';
    }
}