import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatInput } from '../../chat-input/chat-input';

@Component({
  selector: 'app-chat-page',
  standalone: true,
  imports: [CommonModule, ChatInput],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.css'
})
export class ChatPage {
  conversations = signal<Conversation[]>([
    {
      id: 1,
      role: 'user',
      content: 'What is Angular?'
    },
    {
      id: 2,
      role: 'assistant',
      content: 'Angular is a TypeScript-based, free and open-source single-page application (SPA) framework maintained by Google. It provides a structured framework for building dynamic web applications with features like two-way data binding, dependency injection, and a component-based architecture.'
    }
  ]);

  addMessage(role: 'user' | 'assistant', content: string) {
    this.conversations.update(messages => [
      ...messages,
      { id: Date.now(), role, content }
    ]);
  }
}

interface Conversation {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}