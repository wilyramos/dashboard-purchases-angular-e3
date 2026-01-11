import { createAction, props } from '@ngrx/store';
import { PurchaseRequest } from '@shared/models/purchase-request';

export const loadRequests = createAction(
  '[PR] Load Requests'
);

export const loadRequestsSuccess = createAction(
  '[PR] Load Requests Success',
  props<{ requests: PurchaseRequest[] }>()
);

export const loadRequestsFailure = createAction(
  '[PR] Load Requests Failure',
  props<{ error: string }>()
);

export const updatePurchaseRequestStatus = createAction(
  '[PR] Update Status',
  props<{ id: string; newStatus: PurchaseRequest['status'] }>()
);

export const updatePurchaseRequestStatusSuccess = createAction(
  '[PR] Update Status Success',
  props<{ request: PurchaseRequest }>()
);

export const updatePurchaseRequestStatusFailure = createAction(
  '[PR] Update Status Failure',
  props<{ id: string; previousStatus: PurchaseRequest['status'] }>()
);
