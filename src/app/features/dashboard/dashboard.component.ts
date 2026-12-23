import { Component } from '@angular/core';
import { AvatarModule } from '@openng/optimus-ui/avatar';
import { MessageService } from '@openng/optimus-ui/api';
import { ButtonModule } from '@openng/optimus-ui/button';
import { CardModule } from '@openng/optimus-ui/card';
import { ToastModule } from '@openng/optimus-ui/toast';
import { Router } from '@angular/router';
import { Subject, SubjectForm } from '../../models/subject.model';
import { AuthService } from '../../services/auth.service';
import { TargetStoreService } from '../../services/target-store.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';
import { TargetTableComponent } from './components/target-table/target-table.component';
import { TargetDetailsModalComponent } from './components/target-details-modal/target-details-modal.component';
import { LocationModalComponent } from './components/location-modal/location-modal.component';
import { TargetEditorModalComponent } from './components/target-editor-modal/target-editor-modal.component';
import { DeleteConfirmModalComponent } from './components/delete-confirm-modal/delete-confirm-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    AvatarModule,
    ButtonModule,
    CardModule,
    ToastModule,
    ThemeToggleComponent,
    TargetTableComponent,
    TargetDetailsModalComponent,
    LocationModalComponent,
    TargetEditorModalComponent,
    DeleteConfirmModalComponent,
  ],
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  constructor(
    public store: TargetStoreService,
    public auth: AuthService,
    private router: Router,
    private messages: MessageService,
  ) {}

  selectedSubject: Subject | null = null;
  locationSubject: Subject | null = null;
  deleteSubject: Subject | null = null;
  editorOpen = false;
  editorSubject: Subject | null = null;

  countByCategory(category: Subject['category']): number {
    return this.store.subjects.filter((subject) => subject.category === category).length;
  }

  countByStatus(status: Subject['status']): number {
    return this.store.subjects.filter((subject) => subject.status === status).length;
  }

  openLocation(subject: Subject): void {
    this.selectedSubject = null;
    this.locationSubject = subject;
  }

  openAdd(): void {
    this.editorSubject = null;
    this.editorOpen = true;
  }

  openEdit(subject: Subject): void {
    this.selectedSubject = null;
    this.editorSubject = subject;
    this.editorOpen = true;
  }

  saveEditor(form: SubjectForm): void {
    if (this.editorSubject) {
      this.store.update(this.editorSubject.id, form);
      this.messages.add({
        severity: 'success',
        summary: 'Target updated',
        detail: 'The record was saved.',
      });
    } else {
      this.store.add(form);
      this.messages.add({
        severity: 'success',
        summary: 'Target added',
        detail: 'The record was created.',
      });
    }
    this.editorOpen = false;
  }

  deleteConfirmed(subject: Subject): void {
    this.store.delete(subject.id);
    this.deleteSubject = null;
    if (this.selectedSubject?.id === subject.id) this.selectedSubject = null;
    this.messages.add({
      severity: 'success',
      summary: 'Target deleted',
      detail: 'The record was removed.',
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
