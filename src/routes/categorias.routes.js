import {Router} from "express";
import { methodHTTP as categoriaController} from "../controllers/categorias.controllers.js";
/*  creamos el enrutador*/
const router= Router();
 /*confiuramos la rrespuesta desde server metodo http get  */
router.get("/", categoriaController.getCategirias)

export default router;