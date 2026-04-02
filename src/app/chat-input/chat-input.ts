import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-input',
  imports: [FormsModule],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.css'
})
export class ChatInput {
  message: string = '';
  @Output() sendMessage = new EventEmitter<string>();
  @Output() startRecording = new EventEmitter<void>();

  onSend() {
    if (this.message.trim()) {
      this.sendMessage.emit(this.message.trim());
      this.message = '';
    }
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }

  onMicClick() {
    this.startRecording.emit();
  }
}