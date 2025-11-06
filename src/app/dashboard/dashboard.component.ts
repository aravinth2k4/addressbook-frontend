import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddressbookService } from '../services/addressbook.service';
import { Router } from '@angular/router';   

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  router = inject(Router); 
  contacts: any[] = [];
  searchTerm: string = '';
  searchPerformed: boolean = false;
  newContact = { id: 0, name: '', phoneNo: '', email: '', address: '' };
  editMode: boolean = false;
  addContact: boolean = false;

  responseMessage: string = '';
  isError: boolean = false;

  constructor(private service: AddressbookService) { }

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts() {
    this.searchTerm='';
    console.log("GET IN")
    this.service.getAddresses().subscribe({
      next: (data) => {
        this.contacts = data;
      },
      error: (err) => {
        console.log(err)
        console.error('Error fetching contacts:', err);
        this.responseMessage = 'Failed to load contacts.';
        this.isError = true;
        this.clearMessageAfterDelay();
      }
    });
  }
  // Show/hide state for modal and the contact being edited
  showEditModal = false;

  // When Edit button is clicked, open modal and prefill inputs
  openEditModal(contact: any) {
    // Use a copy for editing, not original
    this.showEditModal = true;
    this.newContact = { ...contact };
    this.editMode = true;
  }
  openAdd() {
    // Use a copy for editing, not original
    this.showEditModal = true;
    this.addContact = true;
  }
  editContact(contact: any) {
    this.newContact = { ...contact };
    this.editMode = true;
  }

  // Hide modal
  closeEditModal() {
    this.showEditModal = false;
    this.editMode = false;
    this.addContact = false;
    this.resetForm();
  }


  addOrUpdateContact() {
    if (this.editMode) {
      console.log("IM Top");
      this.service.updateAddress(this.newContact).subscribe({
        next: (res: any) => {
          // Only close modal and reset if update was successful
          console.log("IM In");
          this.responseMessage = typeof res === 'string' ? res : 'Updated successfully!';
          this.isError = false;
          this.loadContacts();
          this.closeEditModal();   // <-- Close modal on success only
          this.resetForm();
          this.clearMessageAfterDelay();
        },
        error: (err) => {
          // Show backend error message, keep modal open
          this.responseMessage = err?.error ?? 'Failed to update contact.';
          this.isError = true;
          // Do NOT close modal or reset form here
          this.clearMessageAfterDelay();
          console.error('Error:', err);
        }
      });
    } else {
      this.service.addAddress(this.newContact).subscribe({
        next: (res: any) => {
          this.responseMessage = typeof res === 'string' ? res : 'Added successfully!';
          this.isError = false;
          this.showEditModal=false;
          this.loadContacts();
          this.resetForm();
          this.clearMessageAfterDelay();
        },
        error: (err) => {
          this.responseMessage = err?.error ?? 'Failed to add contact.';
          this.isError = true;
          this.clearMessageAfterDelay();
          console.error('Error:', err);
        }
      });
    }
  }


  deleteContact(id: number) {
    if (confirm('Are you sure to delete this contact?')) {
      this.service.deleteAddress(id).subscribe({
        next: () => this.loadContacts(),
        error: (err) => console.error(err)
      });
    }
  }

  resetForm() {
    this.newContact = { id: 0, name: '', phoneNo: '', email: '', address: '' };
    this.editMode = false;
  }

  searchContacts() {
    if (this.searchTerm.trim() === '') {
      this.loadContacts();
      return;
    }
    this.service.searchAddresses(this.searchTerm).subscribe({
      next: (data) => {
        this.contacts = data;
        this.searchPerformed = true;
      },
      error: (err) => {
        if (err.status === 404) {
          this.contacts = [];
          this.searchPerformed = true;
        } else {
          console.error('Error during search:', err);
        }
      }
    });
  }

  // Clears response message automatically after 3 seconds
  clearMessageAfterDelay() {
    setTimeout(() => {
      this.responseMessage = '';
      this.isError = false;
    }, 3000);
  }
  logout() {
    localStorage.removeItem('token');
    alert('Logout successful');
    this.router.navigate(['/login']);
}


}
