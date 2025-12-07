# 🚗 دليل تشغيل موقع Car Showroom

## 📋 المتطلبات الأساسية
- Python 3.8 أو أحدث
- متصفح ويب (Chrome, Firefox, Edge, إلخ)

---

## 🚀 كيفية تشغيل الموقع

### المرة الأولى فقط: تثبيت المكتبات

1. **افتح PowerShell أو Command Prompt** في مجلد المشروع
   - اضغط بزر الماوس الأيمن على المجلد واختر "Open in Terminal"
   - أو اكتب في Terminal:
   ```powershell
   cd "C:\Users\Am\Desktop\Car Showroom GUI Fainal"
   ```

2. **قم بتثبيت المكتبات المطلوبة:**
   ```powershell
   pip install -r requirements.txt
   ```

---

### في كل مرة تريد تشغيل الموقع:

#### ⚡ الطريقة السريعة (خطوة واحدة):

1. **افتح PowerShell** في مجلد المشروع
2. **شغّل الأمر التالي:**
   ```powershell
   python app.py
   ```

3. **افتح المتصفح** واذهب إلى:
   ```
   http://localhost:5000
   ```
   أو
   ```
   http://127.0.0.1:5000
   ```

4. **لإيقاف الموقع:** اضغط `Ctrl + C` في Terminal

---

## 📝 ملاحظات مهمة

### ✅ علامات نجاح التشغيل:
عند تشغيل `python app.py` يجب أن ترى رسائل مثل:
```
Database initialized successfully!
 * Running on http://127.0.0.1:5000
 * Debug mode: on
```

### ⚠️ حل المشاكل الشائعة:

#### المشكلة: `ModuleNotFoundError`
**الحل:** قم بتثبيت المكتبات:
```powershell
pip install Flask Flask-CORS SQLAlchemy
```

#### المشكلة: `Port 5000 is already in use`
**الحل:** إما:
- أغلق البرنامج الذي يستخدم Port 5000
- أو غيّر رقم البورت في ملف `app.py` (السطر 469):
  ```python
  app.run(debug=True, port=5001)  # غيّر 5000 إلى 5001
  ```

#### المشكلة: الموقع لا يفتح في المتصفح
**الحل:**
- تأكد أن Terminal يعرض `Running on http://127.0.0.1:5000`
- جرب العنوان البديل: `http://localhost:5000`
- تأكد أن Firewall لا يمنع الاتصال

---

## 📂 هيكل المشروع

```
Car Showroom GUI Fainal/
├── app.py                    # ملف الخادم الرئيسي (Flask Backend)
├── app.js                    # كود JavaScript للواجهة
├── index.html                # صفحة الويب الرئيسية
├── style.css                 # تنسيقات الموقع
├── requirements.txt          # قائمة المكتبات المطلوبة
├── database_schema.sql       # هيكل قاعدة البيانات
├── car_showroom.db          # قاعدة البيانات (تُنشأ تلقائياً)
└── README_AR.md             # هذا الملف
```

---

## 🎯 الميزات المتاحة

- 🚗 عرض جميع السيارات المتاحة
- 👥 إدارة العملاء والموظفين
- 💰 تتبع المبيعات والمدفوعات
- 🎁 عرض العروض الترويجية
- 🔍 البحث والتصفية
- 🌙 وضع الظلام (Dark Mode)

---

## 🆘 الدعم

إذا واجهت أي مشاكل:
1. تأكد من تثبيت Python بشكل صحيح
2. تأكد من تثبيت جميع المكتبات من `requirements.txt`
3. تحقق من رسائل الخطأ في Terminal
4. تأكد أن جميع الملفات موجودة في نفس المجلد

---

## 🔄 إعادة تشغيل قاعدة البيانات

إذا أردت إعادة تهيئة قاعدة البيانات من جديد:
1. احذف ملف `car_showroom.db`
2. شغّل `python app.py` مرة أخرى
3. سيتم إنشاء قاعدة بيانات جديدة تلقائياً مع البيانات الأولية

---

**تم إنشاء هذا الدليل بواسطة Antigravity AI Assistant** 🤖
