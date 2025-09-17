import express from 'express';
import { PrismaClient } from './generated/prisma/index.js'

const prisma = new PrismaClient()

const app = express();
app.use(express.json());

app.post('/usuarios', async (req,res) => {
   
    await prisma.user.create({
        data: {
            email:req.body.email,
            name:req.body.name,
            age:req.body.age
        }
    })
    res.status(201).json(req.body)
    
})

app.get('/usuarios', async (req,res) => {

    let users = []
        users = await prisma.user.findMany({
            where: {
            name:req.query.name,
            email:req.query.email,
            age:req.query.age
        }
        })
    if(req.query){
        const users = await prisma.user.findMany()
    }else{}

  

    res.status(200).json(users)
})

app.put('/usuarios/:id', async (req,res) => {
   
    await prisma.user.update({
        where: {    
            id:req.params.id
        },
        data: {
            email:req.body.email,
            name:req.body.name,
            age:req.body.age
        }
    })
    res.status(202).json(req.body)
    
})

app.delete('/usuarios/:id', async (req,res) => {
   
    await prisma.user.delete({
        where: {    
            id:req.params.id
        }
    })
    res.status(204).send({message: 'Usuário deletado com sucesso'})

})

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));

/*
1) tipo de rota
2) endereço
*/



/*
criar um usuário
listar usuários
editar usuário
deletar usuário
criar API de usuários
*/

