import { Injectable } from '@angular/core';
import { UiToastComponent } from '@shared/toas/ui-toast/ui-toast.component';

@Injectable({
  providedIn: 'root'
})
export class UiNotificationService {
  private toastComponent!: UiToastComponent;

  registerToast(toastComponent: UiToastComponent) {
    this.toastComponent = toastComponent;
  }

  notifySuccess(message: string) {
    this.toastComponent?.show(message, 'success');
  }

  notifyError(message: string) {
    this.toastComponent?.show(message, 'error');
  }

  notifyInfo(message: string) {
    this.toastComponent?.show(message, 'info');
  }
}
