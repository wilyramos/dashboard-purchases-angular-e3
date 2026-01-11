import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { PurchaseRequest } from '@shared/models/purchase-request';

@Injectable({
    providedIn: 'root'
})
export class PurchaseRequestsService {

    private readonly PURCHASE_REQUESTS_MOCK: PurchaseRequest[] = [
        {
            id: 'PR-001',
            requester: 'David lorence',
            amount: 1957,
            status: 'PENDING',
            createdAt: '2026-01-05T10:00:00'
        },
        {
            id: 'PR-002',
            requester: 'María López',
            amount: 3900,
            status: 'APPROVED',
            createdAt: '2026-01-03T08:30:00'
        },
        {
            id: 'PR-003',
            requester: 'Carlos Díaz',
            amount: 900,
            status: 'REJECTED',
            createdAt: '2026-01-02T14:15:00'
        },
        {
            id: 'PR-004',
            requester: 'Ana Torres',
            amount: 6500,
            status: 'PENDING',
            createdAt: '2026-01-06T09:20:00'
        }
    ];

    private requests: PurchaseRequest[] = [...this.PURCHASE_REQUESTS_MOCK];
    constructor() { }

    getAll(): Observable<PurchaseRequest[]> {
        return of([...this.requests]).pipe(
            delay(600)
        );
    }

    updateStatus(
        id: string,
        newStatus: PurchaseRequest['status']
    ): Observable<PurchaseRequest> {

        const index = this.requests.findIndex(r => r.id === id);

        if (id === 'PR-003') {
            return throwError(() =>
                new Error('Error al actualizar el estado de la solicitud')
            ).pipe(delay(500));
        }

        if (index === -1) {
            return throwError(() =>
                new Error('Solicitud no encontrada')
            );
        }

        this.requests[index] = {
            ...this.requests[index],
            status: newStatus
        };

        return of({ ...this.requests[index] }).pipe(
            delay(500)
        );
    }
}
