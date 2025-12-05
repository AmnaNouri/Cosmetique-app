import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../core/services/contact';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ContactComponent {
  messageData = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private contactService: ContactService) {}

  submitForm() {
    this.contactService.sendMessage(this.messageData).subscribe({
      next: (res: any) => {
        console.log('Message envoyé !', res);
        this.messageData = { name: '', email: '', message: '' };
      },
      error: (err: any) => console.error('Erreur envoi message :', err)
    });
  }
}
