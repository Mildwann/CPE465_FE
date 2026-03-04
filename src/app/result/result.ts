import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule
  ],
  templateUrl: './result.html',
  styleUrl: './result.css',
})
export class Result implements OnInit {
  score = 0;
  canvas: any;
  strategies: string[] = [];
  idea: string = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.idea = params['idea'];

      if (this.idea) {
        this.callAPI();
      }
    });
  }

  callAPI() {
    this.http
      .post<any>('http://localhost:3001/business/analysis-idea', {
        idea: this.idea,
      })
      .subscribe((res) => {
        this.score = res.data.score;
        this.canvas = res.data.canvas;
        this.strategies = res.data.strategies;
        this.cdr.detectChanges();
      });
  }
}