import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';
import { UsageReport } from '@dspace/core/statistics/models/usage-report.model';

import { StatisticsChartComponent } from './statistics-chart.component';

describe('StatisticsChartComponent', () => {
  let component: StatisticsChartComponent;
  let fixture: ComponentFixture<StatisticsChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatisticsChartComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StatisticsChartComponent);
    component = fixture.componentInstance;
    component.report = Object.assign(new UsageReport(), {
      reportType: 'TopCities',
      points: Array.from({ length: 12 }, (_, index) => ({
        id: `city-${index}`,
        label: `City ${index}`,
        type: 'string',
        values: { views: 100 - index },
      })),
    });
    fixture.detectChanges();
  });

  it('limits chart categories and indicates when the table contains more data', () => {
    const canvasContainer = fixture.nativeElement.querySelector('.statistics-chart__canvas') as HTMLElement;
    canvasContainer.style.maxWidth = 'none';
    canvasContainer.style.width = '1000px';
    component.onWindowResize();
    fixture.detectChanges();

    expect(component.visiblePointCount).toBe(10);
    expect(component.hasMoreData).toBeTrue();
    expect(fixture.nativeElement.textContent).toContain('Showing 10 values in the chart');
  });

  it('uses fewer categories for narrow charts', () => {
    const canvasContainer = fixture.nativeElement.querySelector('.statistics-chart__canvas') as HTMLElement;
    canvasContainer.style.width = '360px';
    component.onWindowResize();
    fixture.detectChanges();

    expect(component.visiblePointCount).toBe(5);
  });
});
