import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { PurchaseRequestsRoutingModule } from './purchase-requests-routing.module';

import { PurchaseRequestListComponent } from './components/purchase-request-list/purchase-request-list.component';
import { PurchaseRequestFilterComponent } from './components/purchase-request-filter/purchase-request-filter.component';
import { PurchaseRequestContainerComponent } from './components/purchase-request-container/purchase-request-container.component';
import { PurchaseRequestsPageComponent } from './pages/purchase-requests-page/purchase-requests-page.component';

import { RequestStatusBorderDirective } from './directives/request-status-border.directive';

import { purchaseRequestsReducer } from 'src/app/state/reducers/purchase-requests.reducer';
import { PurchaseRequestsEffects } from 'src/app/state/effects/purchase-requests.effects';


@NgModule({
  declarations: [
    PurchaseRequestListComponent,
    PurchaseRequestFilterComponent,
    PurchaseRequestContainerComponent,
    RequestStatusBorderDirective,
    PurchaseRequestsPageComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PurchaseRequestsRoutingModule,
    StoreModule.forFeature(
      'purchaseRequests',
      purchaseRequestsReducer
    ),

    EffectsModule.forFeature([
      PurchaseRequestsEffects
    ])
  ]
})
export class PurchaseRequestsModule {}
