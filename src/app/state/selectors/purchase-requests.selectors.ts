import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PurchaseRequestsState } from '../purchase-requests.state';
import { PurchaseRequest } from '@shared/models/purchase-request';

export const selectPRState =
    createFeatureSelector<PurchaseRequestsState>('purchaseRequests');

export const selectAllRequests =
  createSelector(
    selectPRState,
    (state): PurchaseRequest[] => state?.requests ?? []
  );


export const selectPendingRequests =
    createSelector(selectAllRequests,
        requests => requests.filter(r => r.status === 'PENDING')
    );

export const selectRequestsByStatus = (status: string) =>
    createSelector(selectAllRequests,
        requests => requests.filter(r => r.status === status)
    );

    //Compuesto
export const totalAmountByStatus =
    createSelector(selectAllRequests, requests =>
        requests.reduce((acc, r) => {
            acc[r.status] = (acc[r.status] || 0) + r.amount;
            return acc;
        }, {} as Record<string, number>)
    );
