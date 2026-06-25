import { Component, Input } from "@angular/core";

@Component({
  selector: "app-page-header",
  standalone: true,
  template: `
    <div class="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 class="font-display text-2xl font-bold tracking-tight text-balance">{{ title }}</h1>
        @if (subtitle) {
          <p class="mt-1 text-sm text-muted-foreground">{{ subtitle }}</p>
        }
      </div>
      <div class="flex items-center gap-2">
        <ng-content />
      </div>
    </div>
  `,
})
export class PageHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input() subtitle?: string;
}
