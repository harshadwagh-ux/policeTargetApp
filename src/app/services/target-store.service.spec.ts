import { TestBed } from '@angular/core/testing';
import { TargetStoreService } from './target-store.service';

describe('TargetStoreService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('adds a target and preserves its name when applying a partial update', () => {
    const store = TestBed.inject(TargetStoreService);
    expect(store.subjects).toHaveLength(25);

    store.add({ name: 'Test Target' });
    const added = store.subjects[store.subjects.length - 1];
    store.update(added.id, { notes: 'Updated notes' });

    const updated = store.subjects.find((subject) => subject.id === added.id);
    expect(updated?.name).toBe('Test Target');
    expect(updated?.notes).toBe('Updated notes');
  });
});
