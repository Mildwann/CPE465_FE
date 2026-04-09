import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule,  } from '@angular/common';
@Component({
  selector: 'app-business',
  standalone: true,
  imports: [
    RouterModule,
    FormsModule,
    CommonModule,
  ],
  templateUrl: './business.html',
  styleUrl: './business.css',
})
export class Business {

  score = 78;

  bmc = {
    partners: ["Supplier วัตถุดิบ", "Grab / Foodpanda", "พาร์ทเนอร์การตลาด"],
    activities: ["ผลิตสินค้า", "การตลาดออนไลน์", "บริหารออเดอร์"],
    resources: ["ทีมงานคุณภาพ", "เงินทุนหมุนเวียน", "สูตรสินค้าเฉพาะตัว"],
    valueProps: ["สินค้าแตกต่างจากตลาด", "คุณภาพสูงราคาจับต้องได้", "จัดส่งรวดเร็ว"],
    relationships: ["บริการหลังการขาย", "ตอบแชทไว 24 ชม.", "โปรโมชั่นสมาชิก"],
    channels: ["Facebook / IG", "Shopee / Lazada", "หน้าร้าน"],
    segments: ["วัยรุ่น Gen Z", "พนักงานออฟฟิศ", "ลูกค้าออนไลน์"],
    costs: ["ต้นทุนวัตถุดิบ", "ค่าโฆษณา", "ค่าขนส่ง"],
    revenues: ["ยอดขายสินค้า", "Subscription", "Affiliate"]
  };
}
