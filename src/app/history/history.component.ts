import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {PasswordHistoryService} from '../services/password-history.service';
import {APP_ROUTES} from '../app.routes';

@Component({
  selector: 'app-history',
  standalone: true,
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})
export class HistoryComponent {
  private historyService = inject(PasswordHistoryService);
  private router = inject(Router);

  public passwordHistory = this.historyService.history;

  navigateToPreviousPage(): void {
    this.router.navigate([APP_ROUTES.GENERATE_PASSWORD]);
  }
}
