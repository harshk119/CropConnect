const path = require("path");
console.log("__dirname:", __dirname);
console.log("path.join(__dirname, '../uploads'):", path.join(__dirname, "../uploads"));
console.log("path.join(__dirname, '../../uploads'):", path.join(__dirname, "../../uploads"));
console.log("process.cwd():", process.cwd());
console.log("path.join(process.cwd(), 'uploads'):", path.join(process.cwd(), 'uploads'));
