import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AutofocusDirective } from './autofocus.directive';

@Component({
  standalone: true,
  imports: [AutofocusDirective],
  template: '<input appAutofocus />',
})
class AutofocusTestHost {}

describe('AutofocusDirective', () => {
  it('focuses its host element after rendering', () => {
    const fixture = TestBed.createComponent(AutofocusTestHost);
    fixture.detectChanges();

    expect(fixture.nativeElement.ownerDocument.activeElement).toBe(
      fixture.nativeElement.querySelector('input'),
    );
  });
});
