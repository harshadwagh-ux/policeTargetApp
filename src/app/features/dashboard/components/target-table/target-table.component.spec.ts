import { TestBed } from '@angular/core/testing';
import { TargetStoreService } from '../../../../services/target-store.service';
import { TargetTableComponent } from './target-table.component';

describe('TargetTableComponent', () => {
  let component: TargetTableComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    component = new TargetTableComponent();
    component.subjects = TestBed.inject(TargetStoreService).subjects;
  });

  it('combines search, status, risk, and gender filters', () => {
    component.statusFilter = 'Under Surveillance';
    component.categoryFilter = 'High';
    component.genderFilter = 'Female';
    component.searchQuery = 'eagle';

    expect(component.filteredSubjects).toHaveLength(1);
    expect(component.filteredSubjects[0].name).toBe('Naina Roy');
  });

  it('sorts filtered records by the selected field and direction', () => {
    component.sortBy = 'age';
    component.sortDirection = 'desc';

    const records = component.filteredSubjects;
    expect(records[0].age).toBeGreaterThanOrEqual(records[1].age);
  });

  it('tracks the active paginator page', () => {
    component.onPageChange({ first: 20, rows: 10 });

    expect(component.pageIndex).toBe(2);
  });
});
