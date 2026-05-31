const fs = require('fs');
const path = require('path');
const readline = require('readline');
function printDetals(){
    const s='report.txt';
    try {
        const files=fs.readdirSync(__dirname);
        files.forEach(file => {
            if (file !== outputFileName) {
            const fullPath = path.join(__dirname, file);
            const fileStats = fs.statSync(fullPath);
            if (fileStats.isFile()) {
                const fileType = path.extname(file);
                const lastModified = fileStats.mtime;
                const fileContent = fs.readFileSync(fullPath, 'utf8');
                fileReportText += `שם הקובץ: ${file}\n`;
                    fileReportText += `סוג הקובץ: ${fileType}\n`;
                    fileReportText += `תאריך עדכון אחרון: ${lastModified}\n`;
                    fileReportText += `תוכן הקובץ:\n${fileContent}\n`;
                    fileReportText += `---------------------------------------\n`;

            }

            }
        });
        fs.writeFileSync(path.join(__dirname, outputFileName), fileReportText, 'utf8');
        console.log(`נוצר קובץ סיכום`);
    } catch (error) {
        console.error("התרחשה שגיאה במהלך סריקת התיקייה:", error.message);
    }
}

const userInput = process.argv[2];

if (!userInput) {
    console.log("לא הוקלד נתיב");
} else {
    
   
    if (fs.existsSync(userInput)) {
       
        
        
        const pathStats = fs.statSync(userInput);
        
        
        if (pathStats.isDirectory()) {
            
            fs.rmSync(userInput, { recursive: true, force: true });
            console.log("התיקייה נמחקה בהצלחה.");
            
        
        } else if (pathStats.isFile()) {
          
            fs.unlinkSync(userInput);
            console.log("הקובץ נמחק בהצלחה.");
        }
        
    } else {
       
        console.log("הנתיב לא קיים");
    }
}