export interface TicketPriorityResponse {
    id: number;
    type: string;
    manualPriority: number;
    createdAt: string;
    username: string;
    calculatedPriority: number;
}
