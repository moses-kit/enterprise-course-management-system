import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { IconComponent } from "../../../shared/components/icon.component";
import { BLOG_POSTS } from "../../../core/data/mock-data";

@Component({
  selector: "app-blog",
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <section class="border-b border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 class="font-display text-3xl font-bold text-balance sm:text-4xl">The EduLearn Blog</h1>
        <p class="mt-2 text-muted-foreground">Insights, tips, and stories to power your learning journey.</p>
      </div>
    </section>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <!-- Featured -->
      <article class="mb-10 grid gap-6 overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2">
        <img [src]="featured.image" [alt]="featured.title" class="h-full max-h-80 w-full object-cover" />
        <div class="flex flex-col justify-center gap-3 p-6 lg:p-8">
          <span class="w-fit rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{{ featured.category }}</span>
          <h2 class="font-display text-2xl font-bold leading-tight text-balance">{{ featured.title }}</h2>
          <p class="text-muted-foreground">{{ featured.excerpt }}</p>
          <div class="mt-2 flex items-center gap-3">
            <img [src]="featured.authorAvatar" [alt]="featured.author" class="h-9 w-9 rounded-full object-cover" />
            <div class="text-sm">
              <p class="font-medium text-foreground">{{ featured.author }}</p>
              <p class="text-muted-foreground">{{ featured.date }} • {{ featured.readTime }}</p>
            </div>
          </div>
        </div>
      </article>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (post of rest; track post.id) {
          <article class="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-lg">
            <img [src]="post.image" [alt]="post.title" class="aspect-video w-full object-cover transition group-hover:scale-105" />
            <div class="flex flex-1 flex-col gap-3 p-5">
              <span class="w-fit rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{{ post.category }}</span>
              <h3 class="font-display text-lg font-bold leading-snug group-hover:text-primary">{{ post.title }}</h3>
              <p class="line-clamp-2 text-sm text-muted-foreground">{{ post.excerpt }}</p>
              <div class="mt-auto flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                <img [src]="post.authorAvatar" [alt]="post.author" class="h-6 w-6 rounded-full object-cover" />
                <span>{{ post.author }}</span><span>•</span><span>{{ post.readTime }}</span>
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  `,
})
export class BlogComponent {
  featured = BLOG_POSTS[0];
  rest = BLOG_POSTS.slice(1);
}
