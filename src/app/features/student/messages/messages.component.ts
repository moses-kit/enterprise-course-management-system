import { Component, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { IconComponent } from "../../../shared/components/icon.component";

interface Thread {
  id: string;
  name: string;
  avatar: string;
  last: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Msg {
  fromMe: boolean;
  text: string;
  time: string;
}

@Component({
  selector: "app-messages",
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  template: `
    <div class="flex h-[calc(100vh-8rem)] overflow-hidden rounded-xl border bg-card">
      <!-- Thread list -->
      <aside class="flex w-full max-w-xs flex-col border-r" [class.hidden]="activeThread() && mobileChat()" [class.md:flex]="true">
        <div class="border-b p-4">
          <h2 class="font-display text-lg font-bold">Messages</h2>
          <div class="relative mt-3">
            <app-icon name="search" [size]="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="text" placeholder="Search conversations" class="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:border-primary" />
          </div>
        </div>
        <div class="flex-1 overflow-y-auto">
          @for (t of threads; track t.id) {
            <button (click)="select(t)" class="flex w-full items-center gap-3 border-b p-4 text-left transition hover:bg-muted/50" [class.bg-muted]="active()?.id === t.id">
              <div class="relative">
                <img [src]="t.avatar" [alt]="t.name" class="h-11 w-11 rounded-full object-cover" />
                @if (t.online) { <span class="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-success"></span> }
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between">
                  <p class="truncate font-medium">{{ t.name }}</p>
                  <span class="text-xs text-muted-foreground">{{ t.time }}</span>
                </div>
                <p class="truncate text-sm text-muted-foreground">{{ t.last }}</p>
              </div>
              @if (t.unread) { <span class="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground">{{ t.unread }}</span> }
            </button>
          }
        </div>
      </aside>
      <!-- Conversation -->
      <section class="flex flex-1 flex-col" [class.hidden]="!mobileChat()" [class.md:flex]="true">
        @if (active(); as a) {
          <header class="flex items-center gap-3 border-b p-4">
            <button (click)="mobileChat.set(false)" class="md:hidden"><app-icon name="arrow-left" [size]="20" /></button>
            <img [src]="a.avatar" [alt]="a.name" class="h-10 w-10 rounded-full object-cover" />
            <div>
              <p class="font-medium">{{ a.name }}</p>
              <p class="text-xs text-success">{{ a.online ? 'Online' : 'Offline' }}</p>
            </div>
          </header>
          <div class="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4">
            @for (m of conversation; track $index) {
              <div class="flex" [class.justify-end]="m.fromMe">
                <div class="max-w-[75%] rounded-2xl px-4 py-2 text-sm" [class]="m.fromMe ? 'bg-primary text-primary-foreground' : 'bg-card border'">
                  <p>{{ m.text }}</p>
                  <p class="mt-1 text-right text-[10px] opacity-70">{{ m.time }}</p>
                </div>
              </div>
            }
          </div>
          <footer class="flex items-center gap-2 border-t p-3">
            <input [(ngModel)]="draft" (keyup.enter)="sendMsg()" type="text" placeholder="Type a message" class="flex-1 rounded-full border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary" />
            <button (click)="sendMsg()" class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"><app-icon name="send" [size]="18" /></button>
          </footer>
        } @else {
          <div class="flex flex-1 flex-col items-center justify-center text-muted-foreground">
            <app-icon name="message-square" [size]="40" />
            <p class="mt-2">Select a conversation</p>
          </div>
        }
      </section>
    </div>
  `,
})
export class MessagesComponent {
  active = signal<Thread | null>(null);
  mobileChat = signal(false);
  activeThread = this.active;
  draft = "";

  threads: Thread[] = [
    { id: "t1", name: "Sarah Chen", avatar: "/instructors/instructor-1.png", last: "Great progress on module 3!", time: "2m", unread: 2, online: true },
    { id: "t2", name: "David Kim", avatar: "/instructors/instructor-2.png", last: "The assignment deadline is extended.", time: "1h", unread: 0, online: true },
    { id: "t3", name: "Study Group: Angular", avatar: "/instructors/instructor-3.png", last: "Anyone free for a session?", time: "3h", unread: 5, online: false },
    { id: "t4", name: "Aisha Patel", avatar: "/instructors/instructor-4.png", last: "Thanks for the feedback.", time: "1d", unread: 0, online: false },
  ];

  conversation: Msg[] = [
    { fromMe: false, text: "Hi Alex! How are you finding the course so far?", time: "10:02 AM" },
    { fromMe: true, text: "Loving it! The architecture module was really clear.", time: "10:04 AM" },
    { fromMe: false, text: "Great progress on module 3! Keep it up.", time: "10:05 AM" },
  ];

  select(t: Thread) {
    this.active.set(t);
    this.mobileChat.set(true);
    t.unread = 0;
  }

  sendMsg() {
    if (!this.draft.trim()) return;
    this.conversation.push({ fromMe: true, text: this.draft, time: "Now" });
    this.draft = "";
  }
}
