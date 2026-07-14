# نظام اعتماد البرامج الثقافية

تطبيق ويب (React + Tailwind) لاستقبال ومراجعة واعتماد طلبات البرامج الثقافية، بواجهة عربية RTL كاملة.

## التشغيل محليًا

```bash
npm install
npm run dev
```

سيعمل التطبيق على `http://localhost:5173`.

## البناء للإنتاج

```bash
npm run build
```

الناتج في مجلد `dist/` جاهز لأي استضافة ثابتة (Vercel، Netlify، إلخ).

## ربط Supabase (قاعدة البيانات + تسجيل الدخول)

1. أنشئ مشروعًا على [supabase.com](https://supabase.com).
2. انسخ `.env.example` إلى `.env` واملأ القيم من Project Settings → API:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
3. نفّذ سكربت إنشاء الجداول (SQL) في محرر SQL بمشروع Supabase — راجع محادثة التصميم للحصول على مخطط الجداول الكامل (`program_requests`, `committee_notes`, `evaluations`, `decisions`, ...).
4. استبدل الدوال الوهمية داخل `src/App.jsx` (`addRequest`, `updateStatus`, `addNote`, `addEvaluation`, `saveDecision`) باستدعاءات فعلية عبر `src/supabaseClient.js` (أمثلة جاهزة داخل الملف).
5. فعّل Supabase Auth واربط جدول `profiles` بالأدوار الثلاثة: `applicant` / `committee` / `admin`، مع سياسات RLS مناسبة لكل دور.

## النشر على الويب

### عبر Vercel (الأسرع)
1. ارفع المشروع إلى مستودع GitHub.
2. سجّل الدخول على vercel.com بحساب GitHub → New Project → اختر المستودع.
3. Vercel يكتشف إعداد Vite تلقائيًا ويبني وينشر المشروع.
4. أضف متغيرات البيئة (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) من إعدادات المشروع في Vercel.
5. اربط نطاقًا رسميًا (مثل `programs.your-entity.gov.sa`) من تبويب Domains.

### عبر Netlify
نفس الخطوات تقريبًا: ادفع الكود → New site from Git → أمر البناء `npm run build` ومجلد النشر `dist`.

## بنية المشروع

```
cultural-approval/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ .env.example
└─ src/
   ├─ main.jsx
   ├─ App.jsx           # كامل واجهات التطبيق
   ├─ index.css
   └─ supabaseClient.js # إعداد الاتصال بقاعدة البيانات
```

## ملاحظة أمنية

هذا التطبيق يتعامل مع طلبات وقرارات رسمية. قبل الإطلاق الفعلي:
- فعّل HTTPS ونطاقًا رسميًا.
- فعّل سياسات RLS في Supabase بدقة حسب الأدوار.
- فكّر في استضافة داخل بنية تحتية سحابية معتمدة أمنيًا للجهة الحكومية بدل استضافة عامة مجانية إذا كانت البيانات حساسة.
