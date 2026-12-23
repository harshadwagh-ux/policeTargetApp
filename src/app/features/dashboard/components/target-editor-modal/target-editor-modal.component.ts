import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from '@openng/optimus-ui/api';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { SelectModule } from '@openng/optimus-ui/select';
import { TextareaModule } from '@openng/optimus-ui/textarea';
import { Subject, SubjectForm } from '../../../../models/subject.model';

@Component({
  selector: 'app-target-editor-modal',
  standalone: true,
  imports: [FormsModule, ButtonModule, DialogModule, InputTextModule, SelectModule, TextareaModule],
  styleUrl: '../../dashboard.component.scss',
  templateUrl: './target-editor-modal.component.html',
})
export class TargetEditorModalComponent implements OnChanges {
  @Input() open = false;
  @Input() subject: Subject | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<SubjectForm>();

  form: SubjectForm = this.emptyForm();
  genderOptions = ['Male', 'Female', 'Other'];
  categoryOptions = ['Low', 'Medium', 'High'];
  statusOptions = ['Active', 'Under Surveillance', 'In Custody'];
  submitted = false;

  constructor(private messages: MessageService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open']?.currentValue) {
      this.form = this.subject ? { ...this.subject } : this.emptyForm();
      this.submitted = false;
    }
  }

  submit(form: NgForm): void {
    this.submitted = true;
    if (form.invalid || !this.form.name.trim()) {
      form.control.markAllAsTouched();
      this.messages.add({
        severity: 'warn',
        summary: 'Check the form',
        detail: 'Correct the highlighted fields before saving.',
      });
      return;
    }

    this.save.emit(this.form);
  }

  private emptyForm(): SubjectForm {
    return {
      name: '',
      alias: '',
      age: 30,
      gender: 'Male',
      nationality: 'Indian',
      category: 'Medium',
      status: 'Active',
      phone: '',
      photo: '',
      notes: '',
    };
  }
}
