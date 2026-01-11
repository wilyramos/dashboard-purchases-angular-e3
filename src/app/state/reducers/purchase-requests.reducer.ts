import { createReducer, on } from '@ngrx/store';
import {
  loadRequests,
  loadRequestsSuccess,
  loadRequestsFailure,
  updatePurchaseRequestStatus,
  updatePurchaseRequestStatusSuccess,
  updatePurchaseRequestStatusFailure
} from '../actions/purchase-requests.actions';
import { PurchaseRequestsState } from '../purchase-requests.state';

export const initialState: PurchaseRequestsState = {
  requests: [],
  loading: false,
  error: null
};

export const purchaseRequestsReducer = createReducer(
  initialState,

  on(loadRequests, state => ({
    ...state,
    loading: true,
    error: null
  })),

  on(loadRequestsSuccess, (state, { requests }) => ({
    ...state,
    loading: false,
    requests
  })),

  on(loadRequestsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(updatePurchaseRequestStatus, (state, { id, newStatus }) => ({
    ...state,
    requests: state.requests.map(r =>
      r.id === id
        ? { ...r, status: newStatus }
        : r
    )
  })),

  on(updatePurchaseRequestStatusSuccess, (state, { request }) => ({
    ...state,
    requests: state.requests.map(r =>
      r.id === request.id ? request : r
    )
  })),

  on(updatePurchaseRequestStatusFailure, (state, { id, previousStatus }) => ({
    ...state,
    requests: state.requests.map(r =>
      r.id === id
        ? { ...r, status: previousStatus }
        : r
    ),
    error: 'No se pudo actualizar el estado'
  }))
);
