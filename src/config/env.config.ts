import "dotenv/config"

const ENV_CONFIG={
PORT:process.env.PORT,
DB_URI:process.env.DB_URI!!,


//!cloudinary

CLOUDINARY_CLOUD_NAME:process.env.CLOUDINARY_CLOUD_NAME,
CLOUDINARY_API_KEY:process.env.CLOUDINARY_API_KEY,
CLOUDINARY_API_SECRET:process.env.CLOUDINARY_API_SECRET,


JWT_SECRET:process.env.JWT_SECRET!!,
JWT_EXPIRES_IN:process.env.JWT_EXPIRES_IN!!,

NODE_ENV:process.env.NODE_ENV,

COOKIE_EXPIRY:Number(process.env.COOKIE_EXPIRY)?? 7,
}
export default ENV_CONFIG;