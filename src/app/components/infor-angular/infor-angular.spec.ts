import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InforAngular } from './infor-angular';

describe('InforAngular', () => {
  let component: InforAngular;
  let fixture: ComponentFixture<InforAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InforAngular],
    }).compileComponents();

    fixture = TestBed.createComponent(InforAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
