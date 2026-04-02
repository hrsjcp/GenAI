import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-history-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './history-page.html',
  styleUrl: './history-page.css'
})
export class HistoryPage {
  historyItems = signal<HistoryItem[]>([
    {
      id: 1,
      title: 'Introduction to Angular',
      preview: 'What is Angular and how does it work?',
      date: '2024-01-15',
      messagesCount: 12
    },
    {
      id: 2,
      title: 'TypeScript Basics',
      preview: 'Explain TypeScript interfaces and types',
      date: '2024-01-14',
      messagesCount: 8
    },
    {
      id: 3,
      title: 'RxJS Operators',
      preview: 'How to use map, filter, and reduce operators',
      date: '2024-01-13',
      messagesCount: 15
    },
    {
      id: 4,
      title: 'Angular Signals',
      preview: 'Understanding reactive state management',
      date: '2024-01-12',
      messagesCount: 6
    },
    {
      id: 5,
      title: 'Dependency Injection',
      preview: 'How DI works in Angular applications',
      date: '2024-01-11',
      messagesCount: 10
    }
  ]);

  searchQuery = signal('');

  filteredHistory = signal<HistoryItem[]>(this.historyItems());

  onSearch(query: string) {
    this.searchQuery.set(query);
    if (query.trim()) {
      const filtered = this.historyItems().filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.preview.toLowerCase().includes(query.toLowerCase())
      );
      this.filteredHistory.set(filtered);
    } else {
      this.filteredHistory.set(this.historyItems());
    }
  }

  deleteHistory(id: number) {
    this.historyItems.update(items => items.filter(item => item.id !== id));
    this.onSearch(this.searchQuery());
  }
}

interface HistoryItem {
  id: number;
  title: string;
  preview: string;
  date: string;
  messagesCount: number;
}