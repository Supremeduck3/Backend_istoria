import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express';
import { requireAdmin } from './src/middleware/clerkAuth.js';
const app = express();

import carreirasRoutes from './src/routes/carreirasRoutes.js';
import cursosRoutes from './src/routes/cursosRoutes.js';
import dicasRoutes from './src/routes/dicaRoutes.js';
import estagioRoutes from './src/routes/estagioRoutes.js';
import noticiasRoutes from './src/routes/noticiasRoutes.js';
import integrantesRoutes from './src/routes/integranteRoutes.js';
import videosRoutes from './src/routes/videosRoutes.js';
import periodosRoutes from './src/routes/periodoRoutes.js';
import simuladosRoutes from './src/routes/simuladoRoutes.js';
import authRoutes from './src/routes/authRoutes.js';

if (!process.env.CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY) {
    throw new Error('Configure CLERK_PUBLISHABLE_KEY e CLERK_SECRET_KEY no .env.');
}

app.use(clerkMiddleware());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get('/', (req,res)=>{
    res.send('A api está funcionando');
});

//rotas

app.use('/auth', authRoutes);
app.use((req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        return requireAdmin(req, res, next);
    }

    return next();
});

app.use('/carreiras',carreirasRoutes);
app.use('/cursos',cursosRoutes);
app.use('/dicas',dicasRoutes);
app.use('/estagio',estagioRoutes);
app.use('/noticias', noticiasRoutes);
app.use('/integrantes', integrantesRoutes);
app.use('/videos', videosRoutes);
app.use('/periodos', periodosRoutes);
app.use('/simulados', simuladosRoutes);


app.use((req,res)=>{
    res.status(404).json({error:'Rota não encontrada'});
})

app.listen(PORT,()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})






