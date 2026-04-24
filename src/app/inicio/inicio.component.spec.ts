import { ComponentFixture, TestBed } from "@angular/core/testing";
import { InicioComponent } from './inicio.component';

describe('InicioComponent', () => {
  let component: InicioComponent;
  let fixture: ComponentFixture<InicioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InicioComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(InicioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // usually preferred over autoDetectChanges()
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});