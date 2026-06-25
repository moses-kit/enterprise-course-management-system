import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { PageHeaderComponent } from "../../../shared/components/page-header.component";
import { Invoice } from "../../../core/models";

@Component({
  selector: "app-billing",
  standalone: true,
  imports: [CommonModule, IconComponent, PageHeaderComponent],
  template: `
    <app-page-header title="Billing & Payments" subtitle="Manage your payment methods and view purchase history." />

    <div class="grid gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2 space-y-6">
        <!-- Payment methods -->
        <div class="card p-5">
          <div class="mb-4 flex items-center justify-between">
            <h2 class="font-display text-lg font-bold">Payment Methods</h2>
            <button class="btn-outline !py-1.5 text-sm"><app-icon name="plus" [size]="16" /> Add</button>
          </div>
          <div class="space-y-3">
            @for (c of cards; track c.last4) {
              <div class="flex items-center gap-4 rounded-lg border p-4">
                <span class="flex h-10 w-14 items-center justify-center rounded bg-primary/15 text-primary"><app-icon name="credit-card" [size]="20" /></span>
                <div class="flex-1">
                  <p class="font-medium">{{ c.brand }} •••• {{ c.last4 }}</p>
                  <p class="text-sm text-muted-foreground">Expires {{ c.expiry }}</p>
                </div>
                @if (c.default) { <span class="badge bg-success/15 text-success">Default</span> }
                <button class="text-muted-foreground hover:text-foreground"><app-icon name="more-vertical" [size]="18" /></button>
              </div>
            }
          </div>
        </div>

        <!-- Invoices -->
        <div class="card overflow-hidden">
          <div class="border-b p-5"><h2 class="font-display text-lg font-bold">Purchase History</h2></div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead class="border-b bg-muted/30 text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th class="px-5 py-3 font-medium">Course</th>
                  <th class="px-5 py-3 font-medium">Date</th>
                  <th class="px-5 py-3 font-medium">Amount</th>
                  <th class="px-5 py-3 font-medium">Status</th>
                  <th class="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody class="divide-y">
                @for (inv of invoices; track inv.id) {
                  <tr class="hover:bg-muted/30">
                    <td class="px-5 py-3 font-medium">{{ inv.courseTitle }}</td>
                    <td class="px-5 py-3 text-muted-foreground">{{ inv.date }}</td>
                    <td class="px-5 py-3">{{ '$' + inv.amount.toFixed(2) }}</td>
                    <td class="px-5 py-3"><span class="badge capitalize" [class]="badge(inv.status)">{{ inv.status }}</span></td>
                    <td class="px-5 py-3 text-right"><button class="text-primary hover:underline"><app-icon name="download" [size]="16" /></button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="space-y-6">
        <div class="card p-5">
          <h2 class="mb-4 font-display text-lg font-bold">Summary</h2>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between"><span class="text-muted-foreground">Total spent</span><span class="font-semibold">$486.97</span></div>
            <div class="flex justify-between"><span class="text-muted-foreground">Courses purchased</span><span class="font-semibold">7</span></div>
            <div class="flex justify-between"><span class="text-muted-foreground">Active subscription</span><span class="font-semibold">Pro Annual</span></div>
          </div>
        </div>
        <div class="card bg-primary p-5 text-primary-foreground">
          <h2 class="font-display text-lg font-bold">Pro Annual</h2>
          <p class="mt-1 text-sm opacity-90">Renews on Jan 15, 2027</p>
          <p class="mt-4 font-display text-3xl font-bold">{{ '$199' }}<span class="text-base font-normal opacity-80">/yr</span></p>
          <button class="btn mt-4 w-full bg-primary-foreground text-primary hover:opacity-90">Manage subscription</button>
        </div>
      </div>
    </div>
  `,
})
export class BillingComponent {
  cards = [
    { brand: "Visa", last4: "4242", expiry: "08/27", default: true },
    { brand: "Mastercard", last4: "8810", expiry: "11/26", default: false },
  ];

  invoices: Invoice[] = [
    { id: "i1", courseTitle: "Advanced TypeScript & Angular", date: "Jan 15, 2026", amount: 89.99, status: "paid", method: "Visa •••• 4242" },
    { id: "i2", courseTitle: "Machine Learning A-Z", date: "Nov 02, 2025", amount: 129.99, status: "paid", method: "Visa •••• 4242" },
    { id: "i3", courseTitle: "AWS Solutions Architect", date: "Oct 18, 2025", amount: 99.99, status: "refunded", method: "Mastercard •••• 8810" },
    { id: "i4", courseTitle: "UX/UI Design Masterclass", date: "Aug 01, 2025", amount: 79.99, status: "paid", method: "Visa •••• 4242" },
    { id: "i5", courseTitle: "Pro Annual Subscription", date: "Jan 15, 2026", amount: 199.0, status: "paid", method: "Visa •••• 4242" },
  ];

  badge(s: string) {
    return { paid: "bg-success/15 text-success", pending: "bg-warning/15 text-warning", refunded: "bg-muted text-muted-foreground" }[s] ?? "bg-muted";
  }
}
