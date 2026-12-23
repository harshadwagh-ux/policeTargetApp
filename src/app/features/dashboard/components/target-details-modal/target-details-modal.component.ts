import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AvatarModule } from '@openng/optimus-ui/avatar';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { Subject } from '../../../../models/subject.model';
import { RiskTagComponent } from '../../../../shared/components/risk-tag/risk-tag.component';

@Component({
  selector: 'app-target-details-modal',
  standalone: true,
  imports: [AvatarModule, ButtonModule, DialogModule, RiskTagComponent],
  styleUrl: '../../dashboard.component.scss',
  templateUrl: './target-details-modal.component.html',
})
export class TargetDetailsModalComponent {
  @Input() subject: Subject | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() location = new EventEmitter<Subject>();
  @Output() edit = new EventEmitter<Subject>();
  @Output() delete = new EventEmitter<Subject>();
}
