import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { UiNotificationService } from '@core/services/ui-notification.service';
import { UiToastComponent } from '@shared/toas/ui-toast/ui-toast.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {

  @ViewChild(UiToastComponent) toastComponent!: UiToastComponent;
  constructor(private ui: UiNotificationService) { }

  title = 'examen-practico-03';

  ngAfterViewInit() {
    this.ui.registerToast(this.toastComponent);
  }
}
