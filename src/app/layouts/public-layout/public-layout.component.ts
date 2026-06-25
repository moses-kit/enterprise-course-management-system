import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { PublicNavbarComponent } from "./public-navbar.component";
import { PublicFooterComponent } from "./public-footer.component";

@Component({
  selector: "app-public-layout",
  standalone: true,
  imports: [RouterOutlet, PublicNavbarComponent, PublicFooterComponent],
  template: `
    <div class="flex min-h-screen flex-col">
      <app-public-navbar />
      <main class="flex-1">
        <router-outlet />
      </main>
      <app-public-footer />
    </div>
  `,
})
export class PublicLayoutComponent {}
