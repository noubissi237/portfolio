import { Component, computed, DOCUMENT, effect, inject, signal } from '@angular/core';
import { content, Lang, profile } from './content';

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly profile = profile;
  protected readonly lang = signal<Lang>(
    this.document.defaultView?.navigator.language.startsWith('de') ? 'de' : 'en',
  );
  protected readonly t = computed(() => content[this.lang()]);

  constructor() {
    effect(() => (this.document.documentElement.lang = this.lang()));
  }

  protected toggleLang(): void {
    this.lang.update((lang) => (lang === 'de' ? 'en' : 'de'));
  }
}
