import { Component, signal } from '@angular/core';
import { ChatInput } from './chat-input/chat-input';

@Component({
  selector: 'app-root',
  imports: [ChatInput],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('GenAI');
}
