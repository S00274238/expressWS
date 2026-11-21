import { Router } from 'express';
import { CarController } from '../controllers/cars';
import { authenticateJWT, authenticateKey } from '../middleware/auth.middleware';
import {validate} from '../middleware/validate.middleware';
import {carParamsSchema, createCarZSchema, updateCarZSchema}  from '../models/cars';


const router = Router();
const carController = new CarController();

router.get('/cars', carController.getAllCars);
router.get('/', authenticateKey, carController.getAllCars)
// router.post('/', authenticateKey, carController.createCar);
router.get('/:id', carController.getCarById);
router.get('/:id', validate(carParamsSchema),carController.getCarById);
router.put('/:id', validate(updateCarZSchema), carController.updateCar);
router.delete('/:id', carController.deleteCar);
router.post('/', validate(createCarZSchema), carController.createCar);
router.delete('/:id', authenticateJWT, validate(carParamsSchema), carController.deleteCar);

export default router;
