import { Component, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { Notification } from "../../../core/models";

@Component({
  selector: "app-notifications",
  standalone: true,
  imports: [CommonModule, IconComponent, PageHeaderComponent],
  template: `
    <app-page-header title="Notifications" subtitle="Stay up to date with your courses and account.">
      <button (click)="markAll()" class="btn-outline !py-2 text-sm"><app-icon name="check-check" [size]="16" /> Mark all read</button>
    </app-page-header>

    <div class="mb-4 flex gap-2">
      @for (f of filters; track f) {
        <button (click)="filter.set(f)" class="rounded-full px-4 py-1.5 text-sm font-medium capitalize transition"
          [class]="filter() === f ? 'bg-primary text-primary-foreground' : 'border hover:bg-muted'">{{ f }}</button>
      }
    </div>

    <div class="card divide-y">
      @for (n of visible(); track n.id) {
        <div class="flex gap-4 p-4 transition hover:bg-muted/30" [class.bg-primary]="!n.read" [class.bg-opacity-5]="!n.read">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" [class]="iconBg(n.type)">
            <app-icon [name]="iconName(n.type)" [size]="18" />
          </span>
          <div class="flex-1">
            <div class="flex items-start justify-between gap-2">
              <p class="font-medium">{{ n.title }}</p>
              <span class="shrink-0 text-xs text-muted-foreground">{{ n.time }}</span>
            </div>
            <p class="text-sm text-muted-foreground">{{ n.message }}</p>
          </div>
          @if (!n.read) { <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"></span> }
        </div>
      } @empty {
        <div class="p-12 text-center text-muted-foreground">No notifications here.</div>
      }
    </div>
  `,
})
export class NotificationsComponent {
  filters = ["all", "unread", "course", "success"];
  filter = signal("all");

  notifications = signal<Notification[]>([
    { id: "n1", title: "New lesson available", message: "Module 4: Advanced State Management is now unlocked in Advanced TypeScript & Angular.", time: "5m ago", read: false, type: "course" },
    { id: "n2", title: "Assignment graded", message: "You scored 94% on the REST API Project assignment.", time: "1h ago", read: false, type: "success" },
    { id: "n3", title: "Live session reminder", message: "Live Q&A with Sarah Chen starts in 30 minutes.", time: "2h ago", read: false, type: "warning" },
    { id: "n4", title: "Certificate issued", message: "Your certificate for Machine Learning A-Z is ready to download.", time: "1d ago", read: true, type: "success" },
    { id: "n5", title: "Welcome to EduLearn", message: "Complete your profile to get personalized course recommendations.", time: "3d ago", read: true, type: "info" },
  ]);

  visible = computed(() => {
    const f = this.filter();
    return this.notifications().filter((n) => f === "all" || (f === "unread" ? !n.read : n.type === f));
  });

  markAll() {
    this.notifications.update((list) => list.map((n) => ({ ...n, read: true })));
  }

  iconName(type: string) {
    return { course: "book-open", success: "check-circle", warning: "alert-triangle", info: "info" }[type] ?? "bell";
  }
  iconBg(type: string) {
    return { course: "bg-primary/15 text-primary", success: "bg-success/15 text-success", warning: "bg-warning/15 text-warning", info: "bg-muted text-muted-foreground" }[type] ?? "bg-muted";
  }
}
