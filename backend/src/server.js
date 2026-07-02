require("dotenv").config();
const app = require("./app");
const PORT = process.env.PORT || 5000;

console.log("PORT:", process.env.PORT);
console.log("DB_NAME:", process.env.DB_NAME);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});