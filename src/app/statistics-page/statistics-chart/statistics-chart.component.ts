import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { UsageReport } from '@dspace/core/statistics/models/usage-report.model';

type ChartMode = 'bar' | 'line' | 'pie';

interface ChartDatum {
  label: string;
  value: number;
}

@Component({
  selector: 'ds-statistics-chart',
  templateUrl: './statistics-chart.component.html',
  styleUrls: ['./statistics-chart.component.scss'],
})
export class StatisticsChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() report: UsageReport;
  @ViewChild('chartCanvas') chartCanvas?: ElementRef<HTMLCanvasElement>;

  mode: ChartMode = 'bar';
  private currentPageIndex = 0;
  private canvasReady = false;
  private resizeObserver?: ResizeObserver;
  private readonly colors = ['#0b3d91', '#d93c72', '#00a7a0', '#f2b134', '#5e60ce', '#ef8354', '#3d8b37', '#7653a6'];

  ngAfterViewInit(): void {
    this.canvasReady = true;
    const container = this.chartCanvas?.nativeElement.parentElement;
    if (container && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.drawChart());
      this.resizeObserver.observe(container);
    }
    this.drawChart();
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }

  ngOnChanges(): void {
    this.currentPageIndex = 0;
    if (this.canvasReady) {
      this.drawChart();
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (this.canvasReady) {
      this.drawChart();
    }
  }

  get visiblePointCount(): number {
    return Math.min(this.maxVisiblePoints, Math.max(0, this.chartData.length - this.pageStartIndex));
  }

  get hasMoreData(): boolean {
    return this.pageCount > 1;
  }

  get totalPointCount(): number {
    return this.chartData.length;
  }

  get pageCount(): number {
    return Math.max(1, Math.ceil(this.chartData.length / this.maxVisiblePoints));
  }

  get currentPageNumber(): number {
    return this.currentPageIndex + 1;
  }

  get pageRangeStart(): number {
    return this.chartData.length ? this.pageStartIndex + 1 : 0;
  }

  get pageRangeEnd(): number {
    return this.pageStartIndex + this.visiblePointCount;
  }

  previousPage(): void {
    this.currentPageIndex = Math.max(0, this.currentPageIndex - 1);
    this.drawChart();
  }

  nextPage(): void {
    this.currentPageIndex = Math.min(this.pageCount - 1, this.currentPageIndex + 1);
    this.drawChart();
  }

  setMode(mode: ChartMode): void {
    this.mode = mode;
    this.drawChart();
  }

  downloadPng(): void {
    const canvas = this.chartCanvas?.nativeElement;
    if (!canvas) {
      return;
    }
    const link = document.createElement('a');
    link.download = `${this.report.reportType || 'statistics'}-${this.mode}-chart.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  private get chartData(): ChartDatum[] {
    if (!this.report?.points?.length) {
      return [];
    }
    const header = Object.keys(this.report.points[0].values)[0];
    return this.report.points.map((point) => ({
      label: point.label ?? '',
      value: Number(point.values[header]) || 0,
    }));
  }

  private drawChart(): void {
    const canvas = this.chartCanvas?.nativeElement;
    this.currentPageIndex = Math.min(this.currentPageIndex, this.pageCount - 1);
    const data = this.chartData.slice(this.pageStartIndex, this.pageStartIndex + this.maxVisiblePoints);
    if (!canvas || !data.length) {
      return;
    }

    const cssWidth = Math.max(canvas.parentElement?.clientWidth || 720, 280);
    const cssHeight = 420;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = cssWidth * ratio;
    canvas.height = cssHeight * ratio;
    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;

    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }
    context.scale(ratio, ratio);
    context.clearRect(0, 0, cssWidth, cssHeight);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, cssWidth, cssHeight);

    if (this.mode === 'pie') {
      this.drawPieChart(context, data, cssWidth, cssHeight);
    } else {
      this.drawCartesianChart(context, data, cssWidth, cssHeight);
    }
  }

  private drawCartesianChart(context: CanvasRenderingContext2D, data: ChartDatum[], width: number, height: number): void {
    const maxValue = Math.max(...data.map(({ value }) => value), 1);
    context.font = '12px Arial, sans-serif';
    const yAxisLabelWidth = context.measureText(this.formatNumber(maxValue)).width;
    const padding = { top: 32, right: 24, bottom: 116, left: Math.max(56, yAxisLabelWidth + 20) };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    context.strokeStyle = '#d9e1ea';
    context.fillStyle = '#4a5568';

    for (let step = 0; step <= 4; step++) {
      const y = padding.top + (chartHeight / 4) * step;
      const value = Math.round(maxValue - (maxValue / 4) * step);
      context.beginPath();
      context.moveTo(padding.left, y);
      context.lineTo(width - padding.right, y);
      context.stroke();
      context.textAlign = 'right';
      context.fillText(this.formatNumber(value), padding.left - 8, y + 4);
    }

    const slotWidth = chartWidth / data.length;
    const points = data.map((datum, index) => ({
      x: padding.left + slotWidth * index + slotWidth / 2,
      y: padding.top + chartHeight - (datum.value / maxValue) * chartHeight,
      ...datum,
    }));

    if (this.mode === 'bar') {
      context.fillStyle = '#0b3d91';
      points.forEach(({ x, y, value }) => {
        const barWidth = Math.max(8, slotWidth * 0.62);
        context.fillRect(x - barWidth / 2, y, barWidth, padding.top + chartHeight - y);
        context.fillStyle = '#203040';
        context.textAlign = 'center';
        context.fillText(this.formatNumber(value), x, y - 8);
        context.fillStyle = '#0b3d91';
      });
    } else {
      context.strokeStyle = '#d93c72';
      context.lineWidth = 3;
      context.beginPath();
      points.forEach(({ x, y }, index) => index === 0 ? context.moveTo(x, y) : context.lineTo(x, y));
      context.stroke();
      points.forEach(({ x, y, value }) => {
        context.fillStyle = '#d93c72';
        context.beginPath();
        context.arc(x, y, 4, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = '#203040';
        context.textAlign = 'center';
        context.fillText(this.formatNumber(value), x, y - 9);
      });
    }

    context.fillStyle = '#4a5568';
    points.forEach(({ x, label }) => {
      context.save();
      context.translate(x, height - padding.bottom + 12);
      context.rotate(-Math.PI / 4);
      context.textAlign = 'right';
      context.fillText(this.truncate(label, width < 480 ? 10 : 14), 0, 0);
      context.restore();
    });
  }

  private drawPieChart(context: CanvasRenderingContext2D, data: ChartDatum[], width: number, height: number): void {
    const total = data.reduce((sum, datum) => sum + datum.value, 0) || 1;
    const radius = Math.min(width * 0.2, height * 0.32);
    const centerX = width * 0.27;
    const centerY = height * 0.5;
    const legendX = width * 0.54;
    const legendWidth = width - legendX - 12;
    let angle = -Math.PI / 2;
    context.font = '11px Arial, sans-serif';

    data.forEach((datum, index) => {
      const slice = (datum.value / total) * Math.PI * 2;
      context.fillStyle = this.colors[index % this.colors.length];
      context.beginPath();
      context.moveTo(centerX, centerY);
      context.arc(centerX, centerY, radius, angle, angle + slice);
      context.closePath();
      context.fill();
      angle += slice;
    });

    data.forEach((datum, index) => {
      const y = 38 + index * 34;
      context.fillStyle = this.colors[index % this.colors.length];
      context.fillRect(legendX, y - 10, 12, 12);
      context.fillStyle = '#203040';
      context.textAlign = 'left';
      context.fillText(
        `${this.truncate(datum.label, Math.max(8, Math.floor(legendWidth / 6.5)))} (${this.formatNumber(datum.value)})`,
        legendX + 19,
        y,
      );
    });
  }

  private get maxVisiblePoints(): number {
    const width = this.chartCanvas?.nativeElement.parentElement?.clientWidth || 720;
    return width < 480 ? 5 : width < 768 ? 7 : 10;
  }

  private get pageStartIndex(): number {
    return this.currentPageIndex * this.maxVisiblePoints;
  }

  private formatNumber(value: number): string {
    return new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(value);
  }

  private truncate(value: string, limit: number): string {
    return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
  }
}
