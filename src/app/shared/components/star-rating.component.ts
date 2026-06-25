import { Component, Input } from "@angular/core";
import { IconComponent } from "./icon.component";

@Component({
  selector: "app-star-rating",
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="flex items-center gap-0.5">
      @for (s of stars; track $index) {
        <app-icon name="star" [size]="size"
          [class]="$index < full ? 'text-warning fill-warning' : 'text-muted-foreground/40'" />
      }
    </div>
  `,
  styles: [`:host ::ng-deep .fill-warning svg { fill: currentColor; }`],
})
export class StarRatingComponent {
  @Input({ required: true }) set rating(value: number) {
    this.full = Math.round(value);
  }
  @Input() size = 16;
  stars = [0, 1, 2, 3, 4];
  full = 0;
}
