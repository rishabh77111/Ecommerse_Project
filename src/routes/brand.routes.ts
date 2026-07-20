import express from 'express';
import { create, deleteBrand, getAll, getById, updateBrand } from '../controllers/brand.controller';
import { uploader } from '../middlewares/multer.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { Role } from '../@types/enum.types';

const upload=uploader();
const router=express.Router();

router.post("/create",authenticate([Role.ADMIN,Role.SUPER_ADMIN]),upload.single("logo"),create);
router.get("/all",authenticate(),getAll);
router.get("/:id",getById);
router.put("/:id",authenticate([Role.ADMIN,Role.SUPER_ADMIN]),upload.single("logo"),updateBrand);
router.delete("/:id",authenticate([Role.ADMIN,Role.SUPER_ADMIN]),deleteBrand);

export default router;