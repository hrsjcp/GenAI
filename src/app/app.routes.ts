import { Routes } from '@angular/router';
import { ChatPage } from './pages/chat-page/chat-page';
import { HistoryPage } from './pages/history-page/history-page';
import { SettingsPage } from './pages/settings-page/settings-page';

export const routes: Routes = [
  { path: '', redirectTo: 'chat', pathMatch: 'full' },
  { path: 'chat', component: ChatPage },
  { path: 'history', component: HistoryPage },
  { path: 'settings', component: SettingsPage }
];