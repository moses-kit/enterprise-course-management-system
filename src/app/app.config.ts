import { ApplicationConfig, provideZoneChangeDetection } from "@angular/core";
import { provideRouter, withInMemoryScrolling } from "@angular/router";
import { provideLucideIcons } from "@lucide/angular";
import { routes } from "./app.routes";
import { APP_ICONS } from "./shared/icons";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: "top", anchorScrolling: "enabled" }),
    ),
    provideLucideIcons(APP_ICONS),
  ],
};
