import { Component, Input } from '@angular/core';
import { TagModule } from '@openng/optimus-ui/tag';
import { Subject } from '../../../models/subject.model';

@Component({
  selector: 'app-risk-tag',
  standalone: true,
  imports: [TagModule],
  template: ` <p-tag [value]="label" [severity]="severity" /> `,
})
export class RiskTagComponent {
  @Input({ required: true }) category!: Subject['category'];
  @Input() showRiskLabel = false;

  get label(): string {
    return this.showRiskLabel ? `${this.category} Risk` : this.category;
  }

  get severity(): 'danger' | 'warn' | 'success' {
    if (this.category === 'High') return 'danger';
    if (this.category === 'Medium') return 'warn';
    return 'success';
  }
}
