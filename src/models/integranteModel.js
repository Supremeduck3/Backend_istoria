import prisma from '../lib/prismaClient.js';
import createCrudModel from './crudModel.js';

export default createCrudModel(prisma.integrante);
