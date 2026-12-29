import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { appLinks } from '../../config/app-links';
import { AppButtonsComponent } from '../app-buttons/app-buttons.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, AppButtonsComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly appLinks = appLinks;
  readonly currentYear = new Date().getFullYear();
}
