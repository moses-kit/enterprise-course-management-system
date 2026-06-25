import { Component, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { AuthService } from "../../../core/services/auth.service";

@Component({
  selector: "app-profile",
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent, PageHeaderComponent],
  template: `
    <app-page-header title="Profile & Settings" subtitle="Manage your personal information and preferences." />

    <div class="grid gap-6 lg:grid-cols-[220px_1fr]">
      <!-- Tabs -->
      <nav class="flex gap-2 overflow-x-auto lg:flex-col">
        @for (t of tabs; track t.id) {
          <button (click)="tab.set(t.id)" class="flex items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium transition"
            [class]="tab() === t.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'">
            <app-icon [name]="t.icon" [size]="18" /> {{ t.label }}
          </button>
        }
      </nav>

      <div class="card p-6">
        @switch (tab()) {
          @case ('account') {
            <div class="flex items-center gap-4 border-b pb-6">
              <img [src]="user()?.avatar" alt="Avatar" class="h-20 w-20 rounded-full object-cover" />
              <div>
                <button class="btn-outline !py-1.5 text-sm"><app-icon name="upload" [size]="16" /> Change photo</button>
                <p class="mt-1 text-xs text-muted-foreground">JPG or PNG. Max 2MB.</p>
              </div>
            </div>
            <div class="mt-6 grid gap-4 sm:grid-cols-2">
              <label class="block"><span class="text-sm font-medium">First name</span>
                <input [ngModel]="user()?.firstName" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <label class="block"><span class="text-sm font-medium">Last name</span>
                <input [ngModel]="user()?.lastName" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <label class="block"><span class="text-sm font-medium">Email</span>
                <input [ngModel]="user()?.email" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <label class="block"><span class="text-sm font-medium">Phone</span>
                <input [ngModel]="user()?.phone" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <label class="block sm:col-span-2"><span class="text-sm font-medium">Bio</span>
                <textarea rows="3" placeholder="Tell us about yourself" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"></textarea></label>
            </div>
            <div class="mt-6 flex justify-end gap-3"><button class="btn-outline">Cancel</button><button class="btn-primary">Save changes</button></div>
          }
          @case ('security') {
            <h3 class="font-display text-lg font-bold">Password</h3>
            <div class="mt-4 grid max-w-md gap-4">
              <label class="block"><span class="text-sm font-medium">Current password</span>
                <input type="password" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <label class="block"><span class="text-sm font-medium">New password</span>
                <input type="password" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <label class="block"><span class="text-sm font-medium">Confirm new password</span>
                <input type="password" class="mt-1 w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
              <button class="btn-primary w-fit">Update password</button>
            </div>
            <div class="mt-8 flex items-center justify-between border-t pt-6">
              <div><p class="font-medium">Two-factor authentication</p><p class="text-sm text-muted-foreground">Add an extra layer of security to your account.</p></div>
              <button (click)="twoFa.set(!twoFa())" class="relative h-6 w-11 rounded-full transition" [class]="twoFa() ? 'bg-primary' : 'bg-muted'">
                <span class="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all" [class]="twoFa() ? 'left-[22px]' : 'left-0.5'"></span>
              </button>
            </div>
          }
          @case ('notifications') {
            <h3 class="font-display text-lg font-bold">Notification preferences</h3>
            <div class="mt-4 divide-y">
              @for (p of prefs; track p.label) {
                <div class="flex items-center justify-between py-4">
                  <div><p class="font-medium">{{ p.label }}</p><p class="text-sm text-muted-foreground">{{ p.desc }}</p></div>
                  <button (click)="p.on = !p.on" class="relative h-6 w-11 rounded-full transition" [class]="p.on ? 'bg-primary' : 'bg-muted'">
                    <span class="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all" [class]="p.on ? 'left-[22px]' : 'left-0.5'"></span>
                  </button>
                </div>
              }
            </div>
          }
        }
      </div>
    </div>
  `,
})
export class ProfileComponent {
  private auth = inject(AuthService);
  user = this.auth.currentUser;
  tab = signal("account");
  twoFa = signal(true);

  tabs = [
    { id: "account", label: "Account", icon: "user" },
    { id: "security", label: "Security", icon: "shield" },
    { id: "notifications", label: "Notifications", icon: "bell" },
  ];

  prefs = [
    { label: "Course updates", desc: "New lessons and announcements", on: true },
    { label: "Assignment reminders", desc: "Upcoming deadlines and due dates", on: true },
    { label: "Promotional emails", desc: "Discounts and new course launches", on: false },
    { label: "Weekly digest", desc: "Summary of your learning activity", on: true },
  ];
}
