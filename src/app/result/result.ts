import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';



@Component({
  selector: 'app-result',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    RouterLink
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

        this.callAPI();
    });
  } 
  // ngOnInit() {
  //   this.route.queryParams.subscribe(params => {
  //     this.idea = params['idea'];

  //     if (this.idea) {
  //       this.callAPI();
  //     }
  //   });
  // }

  // callAPI() {
  //   this.http
  //     .post<any>('http://localhost:3001/business/analysis-idea', {
  //       idea: this.idea,
  //     })
  //     .subscribe((res) => {
  //       this.score = res.data.score;
  //       this.canvas = res.data.canvas;
  //       this.strategies = res.data.strategies;
  //       this.cdr.detectChanges();
  //     });
  // }
  callAPI() {
  const mockRes = {
    data: {
      score: 78,
      canvas: {
        keyPartners: [
          'Supplier วัตถุดิบ',
          'แพลตฟอร์มเดลิเวอรี่ (Grab, Foodpanda)',
          'พาร์ทเนอร์ด้านการตลาด'
        ],
        keyActivities: [
          'ผลิตสินค้า',
          'ทำการตลาดออนไลน์',
          'บริหารออเดอร์'
        ],
        keyResources: [
          'ทีมงาน',
          'เงินทุน',
          'สูตรสินค้า'
        ],
        valuePropositions: [
          'สินค้าแตกต่างจากตลาด',
          'คุณภาพสูงในราคาจับต้องได้',
          'จัดส่งรวดเร็ว'
        ],
        customerRelationships: [
          'บริการหลังการขาย',
          'ตอบแชทเร็ว',
          'มีโปรโมชัน'
        ],
        channels: [
          'Facebook',
          'Instagram',
          'Shopee / Lazada'
        ],
        customerSegments: [
          'วัยรุ่น',
          'คนทำงาน',
          'ลูกค้าออนไลน์'
        ],
        costStructure: [
          'ต้นทุนวัตถุดิบ',
          'ค่าโฆษณา',
          'ค่าขนส่ง'
        ],
        revenueStreams: [
          'ขายสินค้า',
          'Subscription',
          'Affiliate'
        ]
      },
      strategies: [
        'เน้นสร้างแบรนด์ผ่าน TikTok และ Reels',
        'ใช้โปรโมชั่นช่วงเปิดตัวเพื่อดึงลูกค้า',
        'สร้างความแตกต่างด้วย Story ของสินค้า'
      ]
    }
  };

  // simulate delay (เหมือน API จริง)
    this.score = mockRes.data.score;
    this.canvas = mockRes.data.canvas;
    this.strategies = mockRes.data.strategies;
    this.cdr.detectChanges();
}

  data = {
    score: 78,
    status: "ระดับดี (Good Potential)",
    channels: {
      online: 75,
      onsite: 25
    },
    reasonForScore: [
      {
        title: "ค่าธรรมเนียมแพลตฟอร์มสูง (GP/Commission)",
        detail: "การใช้ Grab/Foodpanda เป็นหลักทำให้ถูกหักกำไรไปกว่า 30-35%",
        severity: "High"
      },
      {
        title: "ขาดการระบุจุดเด่นที่ลอกเลียนยาก",
        detail: "สูตรสินค้ายังไม่มีเอกลักษณ์เฉพาะ",
        severity: "Medium"
      },
      {
        title: "กลุ่มลูกค้าเป้าหมายยังกว้างเกินไป",
        detail: "พยายามขายทุกกลุ่มทำให้แบรนด์ไม่ชัด",
        severity: "Medium"
      }
    ],
    strategies: [
      {
        id: "01",
        title: "Short-Video Branding",
        detail: "เน้น TikTok / Reels"
      },
      {
        id: "02",
        title: "Opening Promotion & Data",
        detail: "เก็บ CRM ผ่าน LINE OA"
      },
      {
        id: "03",
        title: "Product Storytelling",
        detail: "เล่าเรื่องสินค้าให้แตกต่าง"
      }
    ],
    locations: [
      {
        area: "อารีย์ - สะพานควาย",
        style: "Concept Store",
        why: "กลุ่มมีกำลังซื้อ"
      },
      {
        area: "สยาม",
        style: "Pop-up",
        why: "สร้างกระแส"
      },
      {
        area: "พระราม 9",
        style: "Cloud Kitchen",
        why: "ลดค่าส่ง"
      }
    ],
     // 🔥 เพิ่มตรงนี้
  gdpMetrics: {
    gpAfterCommission: this.formatCurrency(52000),
    marketValue: this.formatCurrency(1500000),
    growthRate: "14.2%",
    projectedGmv: this.formatCurrency(920000)
  }
    
  };
  formatCurrency(value: number): string {
  return value.toLocaleString('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0
  });
}
}