import {Routes} from '@angular/router';
import {PasswordGeneratorComponent} from './password-generator/password-generator.component';
import {HistoryComponent} from './history/history.component';
import {HomePageComponent} from './home-page/home-page.component';


export enum APP_ROUTES {
  HOME = 'home-page',
  GENERATE_PASSWORD = 'generate-password',
  HISTORY_PASSWORD = 'history-password',
}

export const routes: Routes = [

  // 2️⃣ HOME
  { path: APP_ROUTES.HOME, component: HomePageComponent, title: 'Home Page' },

  // 3️⃣ Генерація
  {
    path: APP_ROUTES.GENERATE_PASSWORD,
    component: PasswordGeneratorComponent,
    title: 'Password Generator',
  },

  // 4️⃣ Історія
  {
    path: APP_ROUTES.HISTORY_PASSWORD,
    component: HistoryComponent,
    title: 'Password History',
  },

  // 5️⃣ Невідомі маршрути → повертаємо на Home
  { path: '**', redirectTo: APP_ROUTES.HOME }
];
