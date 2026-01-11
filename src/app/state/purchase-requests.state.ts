import { PurchaseRequest } from "../shared/models/purchase-request";

export interface PurchaseRequestsState {
    requests: PurchaseRequest[];
    loading: boolean;
    error: string | null;
}
