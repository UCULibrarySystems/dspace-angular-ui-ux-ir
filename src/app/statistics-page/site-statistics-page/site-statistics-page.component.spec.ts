import { CommonModule } from '@angular/common';
import { DebugElement } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  waitForAsync,
} from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  ActivatedRoute,
  Router,
} from '@angular/router';
import { AuthService } from '@dspace/core/auth/auth.service';
import { DSONameService } from '@dspace/core/breadcrumbs/dso-name.service';
import { DSpaceObjectDataService } from '@dspace/core/data/dspace-object-data.service';
import { RemoteData } from '@dspace/core/data/remote-data';
import { RequestEntryState } from '@dspace/core/data/request-entry-state.model';
import { SiteDataService } from '@dspace/core/data/site-data.service';
import { Site } from '@dspace/core/shared/site.model';
import { UsageReport } from '@dspace/core/statistics/models/usage-report.model';
import { UsageReportDataService } from '@dspace/core/statistics/usage-report-data.service';
import { TranslateModule } from '@ngx-translate/core';
import { of } from 'rxjs';

import { StatisticsTableComponent } from '../statistics-table/statistics-table.component';
import { SiteStatisticsPageComponent } from './site-statistics-page.component';

describe('SiteStatisticsPageComponent', () => {

  let component: SiteStatisticsPageComponent;
  let de: DebugElement;
  let fixture: ComponentFixture<SiteStatisticsPageComponent>;
  let findByIdSpy: jasmine.Spy;

  beforeEach(waitForAsync(() => {

    const activatedRoute = {
    };

    const router = {
    };

    findByIdSpy = jasmine.createSpy('findById').and.callFake((id: string) => {
      const reportType = id.slice('site_id_'.length);
      if (reportType === 'TotalDownloads' || reportType === 'TopContinents') {
        return of(new RemoteData(0, 0, 0, RequestEntryState.Error, 'Not found', undefined, 404));
      }

      const points = reportType === 'TotalVisits'
        ? [{ id: 'item-1', label: 'Research item one', type: 'item', values: { views: 12 } }]
        : reportType === 'TotalVisitsPerMonth'
        ? [
          { id: 'May_2026', label: 'May 2026', type: 'date', values: { views: 4 } },
          { id: 'November_2026', label: 'November 2026', type: 'date', values: { views: 8 } },
        ]
        : reportType === 'TopCountries'
          ? [{ id: 'uganda', label: 'Uganda', type: 'string', values: { views: 4 } }]
          : [{ id: 'kampala', label: 'Kampala', type: 'string', values: { views: 3 } }];
      const report = Object.assign(new UsageReport(), {
        id,
        reportType,
        points,
      });

      return of(new RemoteData(0, 0, 0, RequestEntryState.Success, undefined, report, 200));
    });
    const usageReportService = {
      findById: findByIdSpy,
    };

    const nameService = {
      getName: () => of('test dso name'),
    };

    const siteService = {
      find: () => of(Object.assign(new Site(), {
        id: 'site_id',
        _links: {
          self: {
            href: 'test_site_link',
          },
        },
      })),
    };

    const authService = jasmine.createSpyObj('authService', {
      isAuthenticated: of(true),
      setRedirectUrl: {},
    });

    TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot(),
        CommonModule,
        SiteStatisticsPageComponent,
        StatisticsTableComponent,
      ],
      providers: [
        { provide: ActivatedRoute, useValue: activatedRoute },
        { provide: Router, useValue: router },
        { provide: UsageReportDataService, useValue: usageReportService },
        { provide: DSpaceObjectDataService, useValue: {} },
        { provide: DSONameService, useValue: nameService },
        { provide: SiteDataService, useValue: siteService },
        { provide: AuthService, useValue: authService },
      ],
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SiteStatisticsPageComponent);
    component = fixture.componentInstance;
    de = fixture.debugElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should resolve to the correct site', () => {
    expect(de.query(By.css('.header')).nativeElement.id)
      .toEqual('site_id');
  });

  it('should show a statistics table for each usage report', () => {
    expect(de.query(By.css('ds-statistics-table.site_id_TotalVisits')).nativeElement)
      .toBeTruthy();
  });

  it('should load and display Solr-backed location reports', () => {
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TopCountries');
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TopCities');
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TopRegions');
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TopRegionViews');
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TopCityViews');
    expect(de.query(By.css('ds-statistics-table.site_id_TopCountries')).nativeElement).toBeTruthy();
    expect(de.query(By.css('ds-statistics-table.site_id_TopCities')).nativeElement).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Uganda');
    expect(fixture.nativeElement.textContent).toContain('Kampala');
  });

  it('should show requested report tabs and explain reports missing from the backend', () => {
    const reportTabs = Array.from(fixture.nativeElement.querySelectorAll('button[role="tab"]')) as HTMLButtonElement[];
    const tabText = reportTabs.map((tab) => tab.textContent).join(' ');

    expect(tabText).toContain('TotalDownloads');
    expect(tabText).toContain('TopContinents');

    const downloadsTab = reportTabs.find((tab) => tab.textContent.includes('TotalDownloads'));
    expect(downloadsTab).toBeDefined();
    downloadsTab?.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.statistics-report-status').textContent)
      .toContain('statistics.report.not-configured');
  });

  it('should show the OpenAlex harvesting guidance on site statistics', () => {
    expect(fixture.nativeElement.textContent).toContain('How OpenAlex indexes UCU repository records');
    expect(fixture.nativeElement.querySelector('a[href="https://openalex.org/sources/S7407122742"]')).toBeTruthy();
  });

  it('should keep monthly statistics visible with month and year labels', () => {
    const monthlyTable = de.query(By.css('ds-statistics-table.site_id_TotalVisitsPerMonth'));

    expect(monthlyTable.nativeElement.textContent).toContain('May 2026');
    expect(monthlyTable.nativeElement.textContent).toContain('November 2026');
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TotalVisits');
    expect(findByIdSpy).toHaveBeenCalledWith('site_id_TotalVisitsPerMonth');
  });
});
