import { Routes } from '@angular/router';
import { ChatPage } from './pages/chat-page/chat-page';
import { HistoryPage } from './pages/history-page/history-page';
import { SettingsPage } from './pages/settings-page/settings-page';
import { LoginPage } from './pages/login-page/login-page';
import { SignupPage } from './pages/signup-page/signup-page';
import { UserProfilePage } from './pages/user-profile-page/user-profile-page';
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPage },
  { path: 'signup', component: SignupPage },
  { path: 'chat', component: ChatPage },
  { path: 'history', component: HistoryPage },
  { path: 'settings', component: SettingsPage },
  { path: 'profile', component: UserProfilePage }
];
