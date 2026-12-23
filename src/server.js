require("dotenv").config();

const app = require("./app");

const port = process.env.PORT || 3000;

app.listen(port, (error) => {
    if (error) throw error;
    console.log(`API rodando em http://localhost:${port}`);
});