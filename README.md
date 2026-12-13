# Ghaida Altukhaim — Portfolio

نسخة مستقلة من البورتفوليو، تعمل كواجهة React + TanStack Router + Vite، دون حساب أو استضافة Lovable ودون قاعدة بيانات أو تسجيل دخول. بقي تصميم ومحتوى الموقع الحالي كما هو. الخطوط تُحمّل من Google Fonts.

## رفع الملفات على GitHub
1. فكّي ضغط الملف على جهازك.
2. أنشئي مستودعًا عامًا جديدًا في حساب gida9 باسم `ghaida-portfolio`، أو `gida9.github.io` للحصول على رابط الحساب الرئيسي.
3. داخل المستودع اختاري Add file → Upload files. ارفعي **محتويات** مجلد ghaida-portfolio وليس الملف المضغوط نفسه.
4. تأكدي من رفع المجلد المخفي `.github` وملف `bun.lock` وملفات الكود. إذا لم يظهر المجلد المخفي أو لم يقبل الموقع رفعه، استخدمي GitHub Desktop: انسخي جميع المحتويات إلى المستودع المحلي ثم Commit وPush.
5. من Settings → Pages اختاري GitHub Actions كمصدر للنشر. من Actions شغّلي Publish portfolio to GitHub Pages إذا لم يبدأ تلقائيًا.
6. بعد نجاح النشر سيظهر رابط الموقع في Settings → Pages.

الرابط المتوقع لمستودع ghaida-portfolio في حساب gida9: `https://gida9.github.io/ghaida-portfolio/`.
الرابط المتوقع لمستودع gida9.github.io: `https://gida9.github.io/`.
هذه روابط متوقعة فقط؛ لم يُرفع المستودع ولم يتم النشر من هنا. نطاق مثل ghaidaaltukhaim.com يحتاج شراءه وربطه بإعدادات Pages.

## التشغيل المحلي
ثبّتي Bun، ثم افتحي Terminal داخل مجلد المشروع:

```sh
bun install --frozen-lockfile
bun run dev
```

## إنتاج ملفات الموقع
```sh
bun run build
bun run preview
```

## الصور
صورة البروفايل ضمن src/assets. لقطات المشاريع الثلاثين في public/project-screenshots، ومربوطة الآن بالمشاريع: كل مربع يعرض أول لقطة كخلفية، ونافذة التفاصيل فيها معرض صور بأسهم ومصغّرات، ويفتح أي لقطة بالحجم الكامل عند الضغط عليها. في Twsaa ERP يمكن تصفية اللقطات حسب الوحدة (Operations وHR وAccounting).
لإضافة صور جديدة: ضعي الملف في public/project-screenshots ثم أضيفي سطرًا في قائمة images للمشروع داخل src/lib/projects.ts.

## حدود النسخة
هذه نسخة ثابتة للبورتفوليو الحالي، وليست تصديرًا لخدمات Cloud. لا تتضمن أسرارًا أو بيانات مستخدمين، ولا تتطلب خدمات Cloud. لا توجد شارة أو اعتماد برمجي على Lovable. النشر التلقائي على GitHub لم يُختبر داخل حسابك؛ يتطلب تفعيل Pages وصلاحيات Actions.
