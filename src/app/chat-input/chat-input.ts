import { Component, EventEmitter, Output, OnDestroy, NgZone, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

// Declare SpeechRecognition API for TypeScript
interface IWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

export interface ChatMessage {
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

@Component({
  selector: 'app-chat-input',
  imports: [FormsModule],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.css'
})
export class ChatInput implements OnDestroy {
  message: string = '';
  isListening: boolean = false;
  isLoading: boolean = false;
  messages: ChatMessage[] = [];
  @Output() sendMessage = new EventEmitter<string>();
  
  private recognition: any = null;
  private silenceTimer: any = null;
  private readonly SILENCE_TIMEOUT: number = 2000; // 2 seconds of silence to stop
  private http = inject(HttpClient);

  constructor(private ngZone: NgZone) {
    this.initSpeechRecognition();
  }

  private initSpeechRecognition(): void {
    const win = window as unknown as IWindow;
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event: SpeechRecognitionEvent) => {
        this.ngZone.run(() => {
          let finalTranscript = '';
          let interimTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript;
            } else {
              interimTranscript += transcript;
            }
          }

          // Update message with final or interim results
          if (finalTranscript) {
            this.message += finalTranscript;
          } else if (interimTranscript) {
            // Show interim results in the input
            const currentText = this.message.substring(0, this.message.lastIndexOf(interimTranscript) === -1 ? this.message.length : this.message.lastIndexOf(interimTranscript));
            this.message = currentText + interimTranscript;
          }

          // Reset silence timer on voice detection
          this.resetSilenceTimer();
        });
      };

      this.recognition.onerror = (event: any) => {
        this.ngZone.run(() => {
          console.error('Speech recognition error:', event.error);
          this.stopListening();
        });
      };

      this.recognition.onend = () => {
        this.ngZone.run(() => {
          this.stopListening();
        });
      };
    }
  }

  onSend() {
    if (this.message.trim()) {
      const messageText = this.message.trim();
      
      // Emit message immediately to show in upper box
      this.sendMessage.emit(messageText);
      
      // Clear input immediately
      this.message = '';
      
      this.isLoading = true;
      
      // Add user message to local chat
      this.messages.push({
        text: messageText,
        sender: 'user',
        timestamp: new Date()
      });
      
      this.http.post('/api/v1/generate-text', { message: messageText }).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          
          // Add assistant response to chat if available
          if (response && response.response) {
            this.messages.push({
              text: response.response,
              sender: 'assistant',
              timestamp: new Date()
            });
          }
        },
        error: (error) => {
          console.error('Error calling generate-text API:', error);
          this.isLoading = false;
          
          // Add error message to chat
          this.messages.push({
            text: 'Sorry, there was an error processing your request.',
            sender: 'assistant',
            timestamp: new Date()
          });
        }
      });
    }
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }

  onMicClick() {
    if (this.isListening) {
      this.stopListening();
    } else {
      this.startListening();
    }
  }

  private startListening(): void {
    if (!this.recognition) {
      console.warn('Speech recognition is not supported in this browser');
      return;
    }

    try {
      this.recognition.start();
      this.isListening = true;
      // Don't start silence timer immediately - wait for speech to be detected first
    } catch (error) {
      console.error('Error starting speech recognition:', error);
    }
  }

  private stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (error) {
        console.error('Error stopping speech recognition:', error);
      }
    }
    this.isListening = false;
    this.clearSilenceTimer();
  }

  private startSilenceTimer(): void {
    this.clearSilenceTimer();
    this.silenceTimer = setTimeout(() => {
      this.ngZone.run(() => {
        this.stopListening();
      });
    }, this.SILENCE_TIMEOUT);
  }

  private resetSilenceTimer(): void {
    this.clearSilenceTimer();
    this.startSilenceTimer();
  }

  private clearSilenceTimer(): void {
    if (this.silenceTimer) {
      clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }

  ngOnDestroy(): void {
    this.clearSilenceTimer();
    if (this.recognition) {
      this.recognition.abort();
    }
  }
}
