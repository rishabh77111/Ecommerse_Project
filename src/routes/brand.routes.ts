import express from 'express';
import { create, deleteBrand, getAll, getById, updateBrand } from '../controllers/brand.controller';
import { uploader } from '../middlewares/multer.middleware';

const upload=uploader();
const router=express.Router();

router.post("/create",upload.single("logo"),create);
router.get("/all",getAll);
router.get("/:id",getById);
router.put("/:id",upload.single("logo"),updateBrand);
router.delete("/:id",deleteBrand);

export default router;