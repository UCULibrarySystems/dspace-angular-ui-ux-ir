import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SiteDataService } from '@dspace/core/data/site-data.service';
import { Site } from '@dspace/core/shared/site.model';
import { TranslateModule } from '@ngx-translate/core';
import { combineLatest } from 'rxjs';
import {
  map,
  switchMap,
} from 'rxjs/operators';

import { ThemedLoadingComponent } from '../../shared/loading/themed-loading.component';
import { VarDirective } from '../../shared/utils/var.directive';
import { StatisticsPageDirective } from '../statistics-page/statistics-page.directive';
import { StatisticsTableComponent } from '../statistics-table/statistics-table.component';

/**
 * Component representing the site-wide statistics page.
 */
@Component({
  selector: 'ds-base-site-statistics-page',
  templateUrl: '../statistics-page/statistics-page.component.html',
  styleUrls: ['./site-statistics-page.component.scss', '../statistics-page/statistics-page.component.scss'],
  imports: [
    CommonModule,
    StatisticsTableComponent,
    ThemedLoadingComponent,
    TranslateModule,
    VarDirective,
  ],
})
export class SiteStatisticsPageComponent extends StatisticsPageDirective<Site> {

  /**
   * The report types to show on this statistics page.
   */
  types: string[] = [
    'TotalVisits',
    'TopCountries',
    'TopCities',
    'TopRegions',
    'TopRegionViews',
    'TopCityViews',
  ];

  showOpenAlexGuidance = false;

  constructor(protected siteService: SiteDataService) {
    super();
  }

  protected getScope$() {
    return this.siteService.find();
  }

  protected getReports$() {
    return this.scope$.pipe(
      switchMap((scope) =>
        combineLatest({
          reports: this.usageReportService.searchStatistics(scope._links.self.href, 0, 100),
          monthlyReport: this.usageReportService.getStatistic(scope.id, 'TotalVisitsPerMonth'),
        }).pipe(
          map(({ reports, monthlyReport }) => [
            ...reports.filter((report) => report.reportType !== monthlyReport.reportType),
            monthlyReport,
          ]),
        ),
      ),
    );
  }
}
