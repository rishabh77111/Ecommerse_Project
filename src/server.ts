import "dotenv/config";
import app from "./app.js";
import ENV_CONFIG from '../src/config/env.config.js'; 


// console.log("PORT:", process.env.PORT);
// console.log("DB_URI:", process.env.DB_URI);
// console.log("CLOUDINARY_CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME);
// console.log("CLOUDINARY_API_KEY:", process.env.CLOUDINARY_API_KEY);

const PORT=ENV_CONFIG.PORT;
console.log(PORT);
app.listen(PORT,()=>{
    console.log(`server is running at ${ENV_CONFIG.DB_URI}`)
});