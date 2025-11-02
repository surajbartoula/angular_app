import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ✅ needed for ngModel

@Component({
  selector: 'app-data-binding',
  standalone: true, // ✅ required for standalone components
  imports: [FormsModule], // ✅ import FormsModule here
  templateUrl: './data-binding.html',
  styleUrls: ['./data-binding.scss'], // ✅ note the plural form
})
export class DataBinding {
  name: string = 'FEDLearning';
  topic: string = 'Data Binding';
  image: string =
    'https://images.unsplash.com/photo-1761979195778-6199039c2388?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1287';
  random = '';

  onSave() {
    alert('Data saved successfully');
  }

  onChange() {
    alert('Country has changed.');
  }
}
