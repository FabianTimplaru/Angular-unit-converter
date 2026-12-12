import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should contain four conversion categories', () => {
    expect(component.categories.length).toBe(4);
  });

  it('should render four navigation links', () => {
    const links = fixture.nativeElement.querySelectorAll('nav a');
    expect(links.length).toBe(4);
  });

  it('should display the application name', () => {
    const toolbar = fixture.nativeElement.querySelector('mat-toolbar');
    expect(toolbar.textContent).toContain('CONVEX');
  });

  it('should render the correct category links', () => {
    const links = fixture.nativeElement.querySelectorAll('nav a');

    expect(links[0].getAttribute('href')).toBe('/distance');
    expect(links[1].getAttribute('href')).toBe('/weight');
    expect(links[2].getAttribute('href')).toBe('/volume');
    expect(links[3].getAttribute('href')).toBe('/currency');
  });

  it('should render an icon for each category', () => {
    const icons = fixture.nativeElement.querySelectorAll('nav mat-icon');
    expect(icons.length).toBe(4);
  });
});