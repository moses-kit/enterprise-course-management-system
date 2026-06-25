import { Component, Input } from "@angular/core";
import { LucideIcon } from "@lucide/angular";

@Component({
  selector: "app-icon",
  standalone: true,
  imports: [LucideIcon],
  template: `<svg [lucideIcon]="name" [size]="size" [class]="class"></svg>`,
})
export class IconComponent {
  @Input({ required: true }) name!: string;
  @Input() size = 20;
  @Input() class = "";
}
