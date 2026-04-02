import { Component, signal } from '@angular/core';
import { ChatInput } from './chat-input/chat-input';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [ChatInput, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('GenAI');
}
