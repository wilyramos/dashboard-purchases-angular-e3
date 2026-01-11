import { Component } from '@angular/core';

interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}


@Component({
  selector: 'app-ui-toast',
  templateUrl: './ui-toast.component.html',
  styleUrls: ['./ui-toast.component.css']
})
export class UiToastComponent {
  toasts: Toast[] = [];

  show(message: string, type: 'success' | 'error' | 'info' = 'info', duration = 3000) {
    const toast: Toast = { message, type };
    this.toasts.push(toast);

    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t !== toast);
    }, duration);
  }
}
