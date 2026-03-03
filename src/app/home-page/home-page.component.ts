import {Component, inject, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {APP_ROUTES} from '../app.routes';


@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit {

  ngOnInit() {
    console.log('APP_ROUTES.HISTORY_PASSWORD = ', APP_ROUTES.HISTORY_PASSWORD);
  }

  private router = inject(Router);

  goToGenerate() {
    this.router.navigate([APP_ROUTES.GENERATE_PASSWORD]);
  }

  goToHistory() {
    this.router.navigate([APP_ROUTES.HISTORY_PASSWORD]);
  }
}
