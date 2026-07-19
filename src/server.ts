import dotenv from 'dotenv';
dotenv.config();
import app from "./app.js";


// console.log("PORT:", process.env.PORT);
// console.log("DB_URI:", process.env.DB_URI);
// console.log("CLOUDINARY_CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME);
// console.log("CLOUDINARY_API_KEY:", process.env.CLOUDINARY_API_KEY);

const PORT=process.env.PORT;
app.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`)
});