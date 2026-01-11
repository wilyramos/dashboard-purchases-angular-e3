import { Component, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'app-purchase-request-filter',
  templateUrl: './purchase-request-filter.component.html',
  styleUrls: ['./purchase-request-filter.component.css'],
})
export class PurchaseRequestFilterComponent {

  @Output() filterChange = new EventEmitter<string>();

  filterControl = new FormControl('');

  constructor() {
    this.filterControl.valueChanges
      .pipe(debounceTime(300))
      .subscribe(value => this.filterChange.emit(value ?? ''));
  }
}
