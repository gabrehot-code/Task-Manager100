# Task Manager (React + Vite)

תיאור קצר
אפליקציית ניהול משימות קומפקטית ב‑React 19 + Vite — הוספה, עריכה, סימון כהושלם, מחיקה, סינון (All / Active / Completed) ושמירה ב‑LocalStorage.

הרצת הפרויקט מקומית
1. התקנת תלויות:
bash
npm install

2. הרצה במצב פיתוח:
bash
npm run dev

3. בנייה לייצור:
bash
npm run build

4. תצוגת פרודקשן מקומית:
bash
npm run preview


רשימת קומפוננטות ואחריותן
App.jsx — מקור האמת: ניהול state, טעינה/שמירה ל‑LocalStorage, debounce וסנכרון בין טאבים.  
components/TaskInput.jsx — קלט מבוקר להוספת מטלה חדשה.  
 components/TaskList.jsx — מיפוי והצגת רשימת המטלות לפי המסנן.  
 components/TaskItem.jsx — פריט יחיד: checkbox, עריכה מקומית (inline), שמירה ומחיקה.  
 components/FilterControls.jsx — כפתורי סינון, ספירת פריטים וכפתור "Clear completed".

מגבלות / באגים ידועים
 LocalStorage מוגבל בגודל (~5MB) ופעולות שמירה הן סינכרוניות — לעומסים גבוהים כדאי להיזהר.  
