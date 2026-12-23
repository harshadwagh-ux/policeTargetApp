import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvatarModule } from '@openng/optimus-ui/avatar';
import { ButtonModule } from '@openng/optimus-ui/button';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { SelectModule } from '@openng/optimus-ui/select';
import { TableModule } from '@openng/optimus-ui/table';
import { TagModule } from '@openng/optimus-ui/tag';
import { Subject, SubjectStatusFilter } from '../../../../models/subject.model';
import { RiskTagComponent } from '../../../../shared/components/risk-tag/risk-tag.component';

@Component({
  selector: 'app-target-table',
  standalone: true,
  imports: [
    FormsModule,
    AvatarModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    TableModule,
    TagModule,
    RiskTagComponent,
  ],
  styleUrl: '../../dashboard.component.scss',
  templateUrl: './target-table.component.html',
})
export class TargetTableComponent implements OnChanges {
  @Input({ required: true }) subjects: Subject[] = [];
  @Output() details = new EventEmitter<Subject>();
  @Output() location = new EventEmitter<Subject>();
  @Output() edit = new EventEmitter<Subject>();
  @Output() delete = new EventEmitter<Subject>();
  @Output() add = new EventEmitter<void>();

  searchQuery = '';
  statusFilter: SubjectStatusFilter = 'All';
  categoryFilter: Subject['category'] | 'All' = 'All';
  genderFilter = 'All';
  sortBy: 'name' | 'age' | 'category' | 'status' = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';
  pageIndex = 0;
  pageSize = 10;
  pageReport = 'Showing {first} to {last} of {totalRecords} records';
  statusOptions = [
    { label: 'All statuses', value: 'All' },
    { label: 'Active', value: 'Active' },
    { label: 'Under Surveillance', value: 'Under Surveillance' },
    { label: 'In Custody', value: 'In Custody' },
  ];
  categoryOptions = [
    { label: 'All risk levels', value: 'All' },
    { label: 'High risk', value: 'High' },
    { label: 'Medium risk', value: 'Medium' },
    { label: 'Low risk', value: 'Low' },
  ];
  genderOptions = [
    { label: 'All genders', value: 'All' },
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Other', value: 'Other' },
  ];
  sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Age', value: 'age' },
    { label: 'Risk', value: 'category' },
    { label: 'Status', value: 'status' },
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['subjects']) {
      const lastPage = Math.max(0, Math.ceil(this.filteredSubjects.length / this.pageSize) - 1);
      this.pageIndex = Math.min(this.pageIndex, lastPage);
    }
  }

  get filteredSubjects(): Subject[] {
    const query = this.searchQuery.trim().toLowerCase();
    const filtered = this.subjects.filter((subject) => {
      const searchMatches =
        !query ||
        subject.name.toLowerCase().includes(query) ||
        subject.alias.toLowerCase().includes(query) ||
        subject.id.toString().includes(query);
      const statusMatches = this.statusFilter === 'All' || subject.status === this.statusFilter;
      const categoryMatches =
        this.categoryFilter === 'All' || subject.category === this.categoryFilter;
      const genderMatches = this.genderFilter === 'All' || subject.gender === this.genderFilter;
      return searchMatches && statusMatches && categoryMatches && genderMatches;
    });

    return filtered.sort((first, second) => {
      const firstValue = first[this.sortBy];
      const secondValue = second[this.sortBy];
      const comparison =
        typeof firstValue === 'number' && typeof secondValue === 'number'
          ? firstValue - secondValue
          : String(firstValue).localeCompare(String(secondValue));
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  onFilterChange(): void {
    this.pageIndex = 0;
  }

  toggleSortDirection(): void {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    this.onFilterChange();
  }

  onPageChange(event: { first: number; rows: number }): void {
    this.pageIndex = Math.floor(event.first / event.rows);
  }

  exportCsv(): void {
    const columns: Array<[string, (subject: Subject) => string | number]> = [
      ['ID', (subject) => subject.id],
      ['Name', (subject) => subject.name],
      ['Alias', (subject) => subject.alias],
      ['Age', (subject) => subject.age],
      ['Gender', (subject) => subject.gender],
      ['Nationality', (subject) => subject.nationality],
      ['Risk', (subject) => subject.category],
      ['Status', (subject) => subject.status],
      ['Last seen', (subject) => subject.lastSeen],
      ['Phone', (subject) => subject.phone],
      ['Location', (subject) => subject.currentLocation.name],
      ['Address', (subject) => subject.currentLocation.address],
      ['Latitude', (subject) => subject.currentLocation.latitude],
      ['Longitude', (subject) => subject.currentLocation.longitude],
      ['Notes', (subject) => subject.notes],
    ];
    const escapeCell = (value: string | number): string => {
      let text = String(value);
      if (/^[\s]*[=+\-@]/.test(text)) text = `'${text}`;
      return `"${text.replaceAll('"', '""')}"`;
    };
    const csv = [
      columns.map(([label]) => escapeCell(label)).join(','),
      ...this.filteredSubjects.map((subject) =>
        columns.map(([, getValue]) => escapeCell(getValue(subject))).join(','),
      ),
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'target-watchlist.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  statusSeverity(status: Subject['status']): 'info' | 'warn' | 'secondary' {
    if (status === 'Active') return 'info';
    if (status === 'Under Surveillance') return 'warn';
    return 'secondary';
  }
}
