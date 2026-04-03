import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ChatInput } from '../../chat-input/chat-input';

@Component({
  selector: 'app-chat-page',
  standalone: true,
  imports: [CommonModule, ChatInput],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.css'
})
export class ChatPage {
  private http = inject(HttpClient);
  isLoading = signal<boolean>(false);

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

  onSendMessage(messageText: string) {
    // Add user message to conversations
    this.addMessage('user', messageText);
    
    // Set loading state
    this.isLoading.set(true);
    
    // Call API
    this.http.post('http://localhost:8000/api/v1/generate-text', { query: messageText }).subscribe({
      next: (response: any) => {
        this.isLoading.set(false);
        
        console.log(response);
        // Add assistant response to chat if available
        if (response && response.generated_text) {
          this.addMessage('assistant', response.generated_text);
        }
      },
      error: (error) => {
        console.error('Error calling generate-text API:', error);
        this.isLoading.set(false);
        
        // Add error message to chat
        this.addMessage('assistant', 'Failed to generate output. Please try again.');
      }
    });
  }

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