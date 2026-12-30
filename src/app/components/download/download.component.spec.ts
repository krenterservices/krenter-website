import { TestBed } from '@angular/core/testing';
import { DownloadComponent } from './download.component';
import { appLinks } from '../../config/app-links';

describe('DownloadComponent', () => {
  function links(storesPublished: boolean, iosTest = ''): (string | null)[] {
    const fixture = TestBed.createComponent(DownloadComponent);
    fixture.componentRef.setInput('storesPublished', storesPublished);
    fixture.componentRef.setInput('iosTest', iosTest);
    fixture.detectChanges();
    return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'), a => a.getAttribute('href'));
  }

  it('offers the browser and the Android test version before the apps are public', () => {
    expect(links(false)).toEqual([appLinks.webApp, appLinks.androidTest]);
  });

  it('adds TestFlight once there is a link', () => {
    expect(links(false, 'https://testflight.apple.com/join/abc')).toContain('https://testflight.apple.com/join/abc');
  });

  it('offers the stores instead of the test versions once they are public', () => {
    expect(links(true)).toEqual([appLinks.webApp, appLinks.googlePlay, appLinks.appStore]);
  });
});
