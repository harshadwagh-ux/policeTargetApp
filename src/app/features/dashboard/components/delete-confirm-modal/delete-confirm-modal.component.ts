import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { Subject } from '../../../../models/subject.model';

@Component({
  selector: 'app-delete-confirm-modal',
  standalone: true,
  imports: [ButtonModule, DialogModule],
  styleUrl: '../../dashboard.component.scss',
  templateUrl: './delete-confirm-modal.component.html',
})
export class DeleteConfirmModalComponent {
  @Input() subject: Subject | null = null;
  @Output() cancel = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<Subject>();
}
