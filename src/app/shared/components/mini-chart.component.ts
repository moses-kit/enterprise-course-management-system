import { Component, Input, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-mini-chart",
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (type === 'bar') {
      <div class="flex h-40 items-end gap-2">
        @for (d of points(); track $index) {
          <div class="flex flex-1 flex-col items-center gap-2">
            <div class="flex w-full flex-1 items-end">
              <div
                class="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
                [style.height.%]="d.height"
                [title]="d.value"
              ></div>
            </div>
            <span class="text-[10px] text-muted-foreground">{{ d.label }}</span>
          </div>
        }
      </div>
    } @else {
      <svg [attr.viewBox]="'0 0 ' + width + ' ' + height" class="h-40 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient [attr.id]="gradId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="hsl(var(--primary))" stop-opacity="0.25" />
            <stop offset="100%" stop-color="hsl(var(--primary))" stop-opacity="0" />
          </linearGradient>
        </defs>
        <polygon [attr.points]="areaPoints()" [attr.fill]="'url(#' + gradId + ')'" />
        <polyline
          [attr.points]="linePoints()"
          fill="none"
          stroke="hsl(var(--primary))"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <div class="mt-1 flex justify-between">
        @for (l of labels; track $index) {
          <span class="text-[10px] text-muted-foreground">{{ l }}</span>
        }
      </div>
    }
  `,
})
export class MiniChartComponent {
  @Input() type: "bar" | "line" = "bar";
  @Input() set data(value: number[]) {
    this._data.set(value);
  }
  @Input() labels: string[] = [];

  private _data = signal<number[]>([]);
  width = 300;
  height = 120;
  gradId = "grad-" + Math.random().toString(36).slice(2, 8);

  points = computed(() => {
    const data = this._data();
    const max = Math.max(...data, 1);
    return data.map((value, i) => ({
      value,
      height: (value / max) * 100,
      label: this.labels[i] ?? "",
    }));
  });

  linePoints = computed(() => {
    const data = this._data();
    const max = Math.max(...data, 1);
    const step = data.length > 1 ? this.width / (data.length - 1) : this.width;
    return data
      .map((value, i) => `${i * step},${this.height - (value / max) * (this.height - 10) - 5}`)
      .join(" ");
  });

  areaPoints = computed(() => {
    const line = this.linePoints();
    if (!line) return "";
    return `0,${this.height} ${line} ${this.width},${this.height}`;
  });
}
