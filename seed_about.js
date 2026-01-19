const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const aboutMeText = `With a dual background in Computer Science and Data Science, I possess a unique ability to look at problems from both an engineering and analytical perspective.

My journey started with web development, creating intuitive interfaces. I later dove deep into data analysis, realizing the power of data-driven decision making. Today, I leverage this combination to build smart, data-intensive applications.`;

const aboutMeTextAr = `مع خلفية مزدوجة في علوم الكمبيوتر وعلم البيانات، أمتلك قدرة فريدة على النظر إلى المشكلات من منظور هندسي وتحليلي.

بدأت رحلتي مع تطوير الويب، وإنشاء واجهات بديهية. ثم تعمقت في تحليل البيانات، وأدركت قوة اتخاذ القرارات القائمة على البيانات. اليوم، أستفيد من هذا المزيج لبناء تطبيقات ذكية وكثيفة البيانات.`;

db.serialize(() => {
    db.run(`UPDATE profile SET about_text = ?, about_text_ar = ? WHERE id = 1 AND (about_text IS NULL OR about_text = '')`,
        [aboutMeText, aboutMeTextAr],
        function (err) {
            if (err) {
                console.error("Error updating profile:", err.message);
            } else {
                console.log(`Row(s) updated: ${this.changes}`);
            }
        });
});

db.close();
