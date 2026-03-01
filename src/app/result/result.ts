import { Component } from '@angular/core';

@Component({
  selector: 'app-result',
  imports: [],
  templateUrl: './result.html',
  styleUrl: './result.css',
  standalone: true,
})
export class Result {
 score = 0;

  ngOnInit() {
    this.score = Math.floor(Math.random() * 31) + 70;
    // จะได้ 70 - 100%
  }
}
