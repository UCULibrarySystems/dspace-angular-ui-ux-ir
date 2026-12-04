import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SiteDataService } from '@dspace/core/data/site-data.service';
import { getFirstCompletedRemoteData } from '@dspace/core/shared/operators';
import { Site } from '@dspace/core/shared/site.model';
import { UsageReport } from '@dspace/core/statistics/models/usage-report.model';
import { TranslateModule } from '@ngx-translate/core';
import {
  combineLatest,
  Observable,
} from 'rxjs';
import {
  map,
  switchMap,
} from 'rxjs/operators';

import { ThemedLoadingComponent } from '../../shared/loading/themed-loading.component';
import { VarDirective } from '../../shared/utils/var.directive';
import { StatisticsPageDirective } from '../statistics-page/statistics-page.directive';
import { StatisticsTableComponent } from '../statistics-table/statistics-table.component';

type SiteReportStatus =
  | { kind: 'empty' }
  | { kind: 'not-configured'; statusCode?: number }
  | { kind: 'failed'; statusCode?: number };

interface SiteReportResult {
  report: UsageReport;
  status?: SiteReportStatus;
}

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
    'TotalVisitsPerMonth',
    'TotalDownloads',
    'TopCountries',
    'TopCities',
    'TopContinents',
    'TopRegions',
    'TopRegionViews',
    'TopCityViews',
  ];

  showOpenAlexGuidance = true;
  reportStatuses: Record<string, SiteReportStatus> = {};

  constructor(protected siteService: SiteDataService) {
    super();
  }

  protected getScope$() {
    return this.siteService.find();
  }

  protected getReports$() {
    return this.scope$.pipe(
      switchMap((scope) =>
        combineLatest(this.types.map((type) => this.getReport(scope.id, type))).pipe(
          map((requestedReports) => {
            const statuses: Record<string, SiteReportStatus> = {};

            requestedReports.forEach(({ report, status }) => {
              if (status) {
                statuses[report.id] = status;
              }
            });

            this.reportStatuses = statuses;
            return requestedReports.map(({ report }) => report);
          }),
        ),
      ),
    );
  }

  override getReportStatus(reportId: string): SiteReportStatus | undefined {
    return this.reportStatuses[reportId];
  }

  private getReport(scopeId: string, reportType: string): Observable<SiteReportResult> {
    const reportId = `${scopeId}_${reportType}`;
    return this.usageReportService.findById(reportId).pipe(
      getFirstCompletedRemoteData(),
      map((remoteData) => {
        if (remoteData.hasSucceeded && remoteData.payload) {
          const report = Object.assign(new UsageReport(), remoteData.payload, {
            points: remoteData.payload.points ?? [],
          });
          return {
            report,
            status: report.points.length > 0 ? undefined : { kind: 'empty' as const },
          };
        }

        return {
          report: Object.assign(new UsageReport(), {
            id: reportId,
            reportType,
            points: [],
          }),
          status: remoteData.statusCode === 404
            ? { kind: 'not-configured' as const, statusCode: remoteData.statusCode }
            : { kind: 'failed' as const, statusCode: remoteData.statusCode },
        };
      }),
    );
  }
}
