import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  step: number = 1;
  isAnalyzing: boolean = false;

  formData = {
    businessName: '',
    userQuestion: '',
    budget: 0,
    location: '',
    targetAudience: '',
    goal: 'profit',
    salesChannel: ''
  };

  nextStep() {
    if (this.step < 3) this.step++;
  }

  prevStep() {
    if (this.step > 1) this.step--;
  }

  setGoal(goal: string) {
    this.formData.goal = goal;
  }

  onSubmit() {
    this.isAnalyzing = true;
    setTimeout(() => {
      this.isAnalyzing = false;
      alert("AI กำลังประมวลผลข้อมูล...");
    }, 2000);
  }

  // ใช้แสดงผล (มี comma)
  get displayBudget(): string {
    return this.formData.budget
      ? this.formData.budget.toLocaleString()
      : '';
  }

  // ตอนพิมพ์
  onBudgetInput(event: any) {
    let value = event.target.value;

    // ลบทุกอย่างที่ไม่ใช่ตัวเลข
    const cleaned = value.replace(/[^\d]/g, '');

    // แปลงเป็น number
    const numeric = parseInt(cleaned, 10);

    this.formData.budget = isNaN(numeric) ? 0 : numeric;
  }

  // ปุ่ม quick select
  setBudget(val: number) {
    this.formData.budget = val;
  }

  setSalesChannel(value: string) {
  this.formData.salesChannel = value;
}
}