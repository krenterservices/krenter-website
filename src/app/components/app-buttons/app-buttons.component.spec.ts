import { TestBed } from '@angular/core/testing';
import { AppButtonsComponent } from './app-buttons.component';

describe('AppButtonsComponent', () => {
  function links(storesPublished: boolean): (string | null)[] {
    const fixture = TestBed.createComponent(AppButtonsComponent);
    fixture.componentRef.setInput('storesPublished', storesPublished);
    fixture.detectChanges();
    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    return Array.from(anchors, a => a.getAttribute('href'));
  }

  it('only offers the browser while the phone apps are not public', () => {
    expect(links(false)).toEqual(['https://app.krenter.org/']);
  });

  it('adds the page of the app in each store once they are', () => {
    expect(links(true)).toEqual([
      'https://app.krenter.org/',
      'https://apps.apple.com/app/id6763086779',
      'https://play.google.com/store/apps/details?id=com.krenter.app',
    ]);
  });
});
