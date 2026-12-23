import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { content, profile } from './content';

describe('App', () => {
  it('shows the name and switches language', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain(profile.name);

    const role = () => page.querySelector('.role')?.textContent?.trim();
    const before = role();
    page.querySelector<HTMLButtonElement>('.lang')?.click();
    await fixture.whenStable();
    expect(role()).not.toBe(before);
    expect([content.de.role, content.en.role]).toContain(role());
  });
});
