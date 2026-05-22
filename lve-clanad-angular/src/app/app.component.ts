import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon.component';
import { ChequeLoggerComponent } from './cheque-logger/cheque-logger.component';

interface ToolbarButton {
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, IconComponent, ChequeLoggerComponent],
  template: `
    <div class="lve-root">
      <!-- Header -->
      <header class="lve-header">
        <div class="lve-header-inner">
          <img class="lve-logo" src="assets/lv-logo.png" alt="LV=" />
          <div class="lve-header-divider"></div>
          <div class="lve-header-title">Client Annuity Administration System</div>
          <button type="button" class="lve-btn lve-btn-sm">
            <app-icon name="logout" [size]="16"></app-icon>
            <span>Logout</span>
          </button>
        </div>
      </header>

      <!-- Main -->
      <main class="lve-main">
        <div class="lve-toolbar-row">
          <button
            *ngFor="let b of leadingButtons"
            type="button"
            class="lve-btn lve-btn-secondary lve-btn-sm"
            [title]="b.label"
            [disabled]="b.disabled"
          >
            <span>{{ b.label }}</span>
          </button>

          <button
            type="button"
            class="lve-btn lve-btn-secondary lve-btn-sm"
            title="Log"
            (click)="logOpen = true"
          >
            <app-icon name="history"></app-icon>
            <span>Log</span>
          </button>

          <button
            *ngFor="let b of trailingButtons"
            type="button"
            class="lve-btn lve-btn-secondary lve-btn-sm"
            [title]="b.label"
            [disabled]="b.disabled"
          >
            <span>{{ b.label }}</span>
          </button>
        </div>

        <app-cheque-logger [open]="logOpen" (closed)="logOpen = false"></app-cheque-logger>
      </main>

      <!-- Footer -->
      <footer class="lve-footer">
        <img class="lve-logo" src="assets/lv-logo.png" alt="LV=" />
        <div class="lve-footer-text">
          Liverpool Victoria Financial Services Limited · County Gates, Bournemouth BH1 2NF
        </div>
      </footer>
    </div>
  `,
})
export class AppComponent {
  logOpen = false;

  readonly leadingButtons: ToolbarButton[] = [
    { label: 'New App', disabled: true },
    { label: 'New Quote', disabled: true },
    { label: 'Sim App', disabled: true },
    { label: 'Edit', disabled: true },
    { label: 'Cancel', disabled: true },
    { label: 'Search', disabled: true },
  ];

  readonly trailingButtons: ToolbarButton[] = [
    { label: 'CRS', disabled: true },
    { label: 'Reports', disabled: true },
    { label: 'Company', disabled: true },
  ];
}
