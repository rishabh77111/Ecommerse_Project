import { v2 as cloudinary } from 'cloudinary';
import ENV_CONFIG from '../config/env.config';   // adjust path as needed

cloudinary.config({
    cloud_name: ENV_CONFIG.CLOUDINARY_CLOUD_NAME,
    api_key: ENV_CONFIG.CLOUDINARY_API_KEY,
    api_secret: ENV_CONFIG.CLOUDINARY_API_SECRET,
});

export default cloudinary;