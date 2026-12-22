# TSC Startup Toolkit v2.0 — Full Product Proposal & Feasibility Workspace

Workspace phát triển sản phẩm, lập kế hoạch tài chính, phân tích thị trường và thẩm định BOD chuẩn startup dành cho **The Student Council (TSC) · Event Department — Product Development**.

## 10 Phân hệ tích hợp hoàn chỉnh
1. **Dashboard & Health Check**: KPI điều hành, BOD Feasibility Score (/100), Pre-Flight Audit tự động phát hiện Blocker/Warning, thống kê A/R/V/T và Section 01 Executive Snapshot.
2. **Idea Discovery & SCAMPER**: Khung Problem → Solution → Product, 7 lăng kính SCAMPER lưu ghi chú trực tiếp, và Weighted Opportunity Score.
3. **Market Intelligence**: TAM / SAM / SOM Calculator + biểu đồ Recharts, máy tính CAGR, Ma trận đối thủ cạnh tranh + biểu đồ định vị Price vs. Quality.
4. **Customer Lab & WTP**: Customer Persona Builder, phân tách Interest ≠ Purchase Intent ≠ Pre-order, kiểm định trần WTP, và **Google Forms CSV Importer** (tải file hoặc dán CSV).
5. **Product Design, RICE & BOM**: Section 02 Specs/USP/IP Compliance [REQ], Value Proposition Canvas, ưu tiên tính năng RICE, và BOM Builder đồng bộ 1 chạm sang Financial Lab.
6. **Production & Supplier Hub**: Track A (DIY Workflow, Man-hours, Công suất) & Track B (Supplier Database + Weighted Scoring: Price 25%, Quality 30%, Lead Time 20%, MOQ 15%, Comm 10%).
7. **Financial Lab & What-If**: Bảng chi phí áp dụng **Golden Rule TBD**, Margin vs. Markup, Target Price, biểu đồ điểm hòa vốn (Operating BEP & Cash BEP), ma trận 3 kịch bản chuẩn BOD (50% / 80% / 100%), What-If Stress-Test Simulator và Startup Unit Economics (CAC, LTV, LTV/CAC, Payback, Churn).
8. **Marketing & Sales Studio**: Marketing Funnel Reality Check liên kết Section 06 → Section 05 (Sales Gap Check), ROAS, máy tính tác động chiết khấu/combo và kế hoạch kênh bán hàng.
9. **Operations, Timeline & Risk**: Công suất nhân sự, 7 cột mốc triển khai (Milestones), Ma trận RACI và Risk Register 5×5 (P × I, bắt buộc Contingency Plan cho rủi ro High ≥ 15).
10. **Proposal Builder & BOD Portal**: Tổng hợp Proposal hoàn chỉnh, so sánh song song nhiều sản phẩm, xuất Markdown (.md), CSV chi phí, JSON backup/import và In / Lưu PDF.

## Cài đặt & Deploy lên Vercel
```bash
npm install
npm test
npm run dev
```
Đẩy lên GitHub và bấm **Import Project** trên [vercel.com/new](https://vercel.com/new) — Vercel tự động nhận diện Next.js 15 qua `vercel.json`.
