import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class ThemeService {
  readonly isDark = signal<boolean>(this.getInitial());

  private getInitial(): boolean {
    if (typeof window === "undefined") return false;
    const stored = localStorage.getItem("edulearn-theme");
    if (stored) return stored === "dark";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  }

  init(): void {
    this.apply(this.isDark());
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.apply(next);
    localStorage.setItem("edulearn-theme", next ? "dark" : "light");
  }

  private apply(dark: boolean): void {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", dark);
  }
}
