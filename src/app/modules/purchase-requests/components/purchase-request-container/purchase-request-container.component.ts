import {
	Component, OnInit
} from '@angular/core';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

import { PurchaseRequest } from '@shared/models/purchase-request';
import { selectAllRequests, totalAmountByStatus } from 'src/app/state/selectors/purchase-requests.selectors';

import { loadRequests, updatePurchaseRequestStatus } from 'src/app/state/actions/purchase-requests.actions';

@Component({
	selector: 'app-purchase-request-container',
	templateUrl: './purchase-request-container.component.html',
	styleUrls: ['./purchase-request-container.component.css'],
})
export class PurchaseRequestContainerComponent implements OnInit {

	private filterSubject = new BehaviorSubject<string>('');
	filter$ = this.filterSubject.asObservable();

	requests$ = this.store.select(selectAllRequests);
	totals$ = this.store.select(totalAmountByStatus);

	filteredRequests$ = combineLatest([
		this.requests$,
		this.filter$
	]).pipe(
		map(([requests, filter]) =>
			requests.filter(r =>
				r.requester.toLowerCase().includes(filter.toLowerCase())
			)
		)
	);

	constructor(private store: Store) { }

	ngOnInit(): void {
		this.store.dispatch(loadRequests());
	}

	onFilterChange(filter: string): void {
		this.filterSubject.next(filter);
	}

	onStatusChange(event: {
		id: string;
		newStatus: PurchaseRequest['status'];
	}): void {
		this.store.dispatch(updatePurchaseRequestStatus(event));
	}
}
