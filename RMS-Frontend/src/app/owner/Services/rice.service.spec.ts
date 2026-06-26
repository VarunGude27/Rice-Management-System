import { TestBed } from '@angular/core/testing';

import { RiceService } from './rice.service';

describe('RiceService', () => {
  let service: RiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
