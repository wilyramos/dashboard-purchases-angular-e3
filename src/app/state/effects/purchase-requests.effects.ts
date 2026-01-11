import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of, EMPTY } from 'rxjs';
import {
    catchError,
    map,
    mergeMap,
    switchMap, withLatestFrom
} from 'rxjs/operators';

import { PurchaseRequestsService } from '@core/services/purchase-requests.service';
import { selectAllRequests } from '../selectors/purchase-requests.selectors';
import { PurchaseRequest } from '@shared/models/purchase-request';
import { UiNotificationService } from '@core/services/ui-notification.service';


@Injectable()
export class PurchaseRequestsEffects {

    loadRequests$ = createEffect(() =>
        this.actions$.pipe(
            ofType('[PR] Load Requests'),
            mergeMap(() =>
                this.service.getAll().pipe(
                    map((requests: PurchaseRequest[]) => {
                        this.ui.notifySuccess('Requests cargadas correctamente.');
                        return { type: '[PR] Load Requests Success', requests };
                    }),
                    catchError(error => {
                        this.ui.notifyError('Error al cargar requests: ' + error.message);
                        return of({ type: '[PR] Load Requests Failure', error: error.message });
                    })
                )
            )
        )
    );

    updateStatus$ = createEffect(() =>
        this.actions$.pipe(
            ofType('[PR] Update Status'),
            withLatestFrom(this.store.select(selectAllRequests)),
            switchMap(([action, allRequests]: any) => {
                const { id, newStatus } = action;

                const originalRequest = allRequests.find((r: PurchaseRequest) => r.id === id);
                if (!originalRequest) {
                    this.ui.notifyError('Request no encontrada.');
                    return EMPTY;
                }

                const updatedRequest: PurchaseRequest = {
                    ...originalRequest,
                    status: newStatus
                };

                return this.service.updateStatus(id, newStatus).pipe(
                    map(() => {
                        this.ui.notifySuccess(`Status de la request "${id}" actualizado a "${newStatus}".`);
                        return { type: '[PR] Update Status Success', request: updatedRequest };
                    }),
                    catchError(() => {
                        this.ui.notifyError(`Error al actualizar status de la request "${id}".`);
                        return of({
                            type: '[PR] Update Status Failure',
                            id: originalRequest.id,
                            previousStatus: originalRequest.status
                        });
                    })
                );
            })
        )
    );

    constructor(
        private actions$: Actions,
        private service: PurchaseRequestsService,
        private ui: UiNotificationService,
        private store: Store
    ) { }
}
