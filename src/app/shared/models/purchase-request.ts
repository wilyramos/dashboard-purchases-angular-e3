export interface PurchaseRequest {
    id: string;
    requester: string;
    amount: number;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    createdAt: string;
}
