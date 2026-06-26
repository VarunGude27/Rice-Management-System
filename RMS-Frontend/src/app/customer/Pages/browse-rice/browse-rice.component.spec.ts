import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseRiceComponent } from './browse-rice.component';

describe('BrowseRiceComponent', () => {
  let component: BrowseRiceComponent;
  let fixture: ComponentFixture<BrowseRiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BrowseRiceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowseRiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
