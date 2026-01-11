import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';
import { PurchaseRequest } from '@shared/models/purchase-request';

@Component({
  selector: 'app-purchase-request-list',
  templateUrl: './purchase-request-list.component.html',
  styleUrls: ['./purchase-request-list.component.css'],
})
export class PurchaseRequestListComponent {

  @Input() requests: PurchaseRequest[] = [];

  @Output() statusChange = new EventEmitter<{
    id: string;
    newStatus: PurchaseRequest['status'];
  }>();

  trackById(index: number, item: PurchaseRequest): string {
    return item.id;
  }

  changeStatus(
    request: PurchaseRequest,
    newStatus: PurchaseRequest['status']
  ): void {
    if (request.status !== newStatus) {
      this.statusChange.emit({
        id: request.id,
        newStatus
      });
    }
  }
}
