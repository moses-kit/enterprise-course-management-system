import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { IconComponent } from "../../shared/components/icon.component";

@Component({
  selector: "app-public-footer",
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <footer class="border-t border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div class="lg:col-span-2">
            <a routerLink="/" class="flex items-center gap-2">
              <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <app-icon name="graduation-cap" [size]="20" />
              </span>
              <span class="font-display text-lg font-bold">EduLearn</span>
            </a>
            <p class="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The enterprise learning platform trusted by universities, training institutions,
              and corporate academies to deliver world-class education at scale.
            </p>
            <div class="mt-5 flex gap-2">
              @for (s of socials; track s) {
                <a href="#" class="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary" [attr.aria-label]="s">
                  <app-icon [name]="s" [size]="16" />
                </a>
              }
            </div>
          </div>

          @for (col of columns; track col.title) {
            <div>
              <h4 class="text-sm font-semibold text-foreground">{{ col.title }}</h4>
              <ul class="mt-4 space-y-2.5">
                @for (item of col.links; track item.label) {
                  <li>
                    <a [routerLink]="item.route" class="text-sm text-muted-foreground transition-colors hover:text-primary">{{ item.label }}</a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <div class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p class="text-sm text-muted-foreground">&copy; 2026 EduLearn Inc. All rights reserved.</p>
          <div class="flex gap-5 text-sm text-muted-foreground">
            <a href="#" class="hover:text-foreground">Privacy</a>
            <a href="#" class="hover:text-foreground">Terms</a>
            <a href="#" class="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class PublicFooterComponent {
  socials = ["twitter", "facebook", "linkedin", "youtube", "github"];
  columns = [
    {
      title: "Platform",
      links: [
        { label: "Browse Courses", route: "/courses" },
        { label: "Pricing", route: "/pricing" },
        { label: "For Business", route: "/pricing" },
        { label: "Become Instructor", route: "/auth/register" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", route: "/about" },
        { label: "Blog", route: "/blog" },
        { label: "Contact", route: "/contact" },
        { label: "Careers", route: "/about" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", route: "/faq" },
        { label: "FAQ", route: "/faq" },
        { label: "Community", route: "/blog" },
        { label: "Status", route: "/" },
      ],
    },
  ];
}
