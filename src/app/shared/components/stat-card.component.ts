import { Component, Input } from "@angular/core";
import { IconComponent } from "./icon.component";

@Component({
  selector: "app-stat-card",
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="card p-5">
      <div class="flex items-start justify-between">
        <div>
          <p class="text-sm font-medium text-muted-foreground">{{ label }}</p>
          <p class="mt-2 font-display text-2xl font-bold tracking-tight">{{ value }}</p>
        </div>
        <span class="flex h-11 w-11 items-center justify-center rounded-xl" [class]="tint">
          <app-icon [name]="icon" [size]="22" />
        </span>
      </div>
      @if (trend) {
        <div class="mt-3 flex items-center gap-1.5 text-sm">
          <span class="flex items-center gap-0.5 font-medium" [class]="trendUp ? 'text-success' : 'text-destructive'">
            <app-icon [name]="trendUp ? 'trending-up' : 'arrow-right'" [size]="14" />
            {{ trend }}
          </span>
          <span class="text-muted-foreground">vs last month</span>
        </div>
      }
    </div>
  `,
})
export class StatCardComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string | number;
  @Input({ required: true }) icon!: string;
  @Input() trend?: string;
  @Input() trendUp = true;
  @Input() tint = "bg-primary/15 text-primary";
}
