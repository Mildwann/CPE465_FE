import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { Result } from './result/result';

export const routes: Routes = [
  { path: '', component: Homepage },      // หน้าแรก
  { path: 'result', component: Result }   // หน้า result
];
