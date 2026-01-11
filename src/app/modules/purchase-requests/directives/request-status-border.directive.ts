import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appRequestStatusBorder]'
})
export class RequestStatusBorderDirective {


  @Input() set appRequestStatusBorder(status: string) {
    this.el.nativeElement.style.borderLeft =
      status === 'APPROVED'
        ? '8px solid green'
        : status === 'REJECTED'
          ? '8px solid red'
          : '8px solid gray';
  }


  constructor(private el: ElementRef) { }

}
