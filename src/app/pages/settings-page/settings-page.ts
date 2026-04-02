import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css'
})
export class SettingsPage {
  // Theme settings
  theme = signal<'light' | 'dark' | 'system'>('system');
  
  // AI Model settings
  model = signal('gpt-4');
  temperature = signal(0.7);
  maxTokens = signal(2048);
  
  // Chat settings
  sendOnEnter = signal(true);
  showTimestamps = signal(true);
  saveHistory = signal(true);
  
  // Voice settings
  voiceEnabled = signal(true);
  autoStopSilence = signal(2);
  
  // Notification settings
  notificationsEnabled = signal(true);
  soundEnabled = signal(true);
  
  // API settings
  apiKey = signal('');
  apiEndpoint = signal('https://api.openai.com/v1');

  saveSettings() {
    // Simulate saving settings
    console.log('Settings saved:', {
      theme: this.theme(),
      model: this.model(),
      temperature: this.temperature(),
      maxTokens: this.maxTokens(),
      sendOnEnter: this.sendOnEnter(),
      showTimestamps: this.showTimestamps(),
      saveHistory: this.saveHistory(),
      voiceEnabled: this.voiceEnabled(),
      autoStopSilence: this.autoStopSilence(),
      notificationsEnabled: this.notificationsEnabled(),
      soundEnabled: this.soundEnabled(),
      apiKey: this.apiKey(),
      apiEndpoint: this.apiEndpoint()
    });
    
    // Show success message
    alert('Settings saved successfully!');
  }

  resetToDefaults() {
    this.theme.set('system');
    this.model.set('gpt-4');
    this.temperature.set(0.7);
    this.maxTokens.set(2048);
    this.sendOnEnter.set(true);
    this.showTimestamps.set(true);
    this.saveHistory.set(true);
    this.voiceEnabled.set(true);
    this.autoStopSilence.set(2);
    this.notificationsEnabled.set(true);
    this.soundEnabled.set(true);
    this.apiKey.set('');
    this.apiEndpoint.set('https://api.openai.com/v1');
  }
}