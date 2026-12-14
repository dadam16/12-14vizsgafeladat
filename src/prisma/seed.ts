import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config';
import {fa, faker} from '@faker-js/faker'
import { PrismaClient } from '../generated/prisma/client.js';
import { max } from 'class-validator';






const adapter = new PrismaMariaDb({
      host: process.env.DATABASE_HOST,
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      port: Number(process.env.DATABASE_PORT),
      database: process.env.DATABASE_DB,
    });
    const db = new PrismaClient({adapter})

    async function main(){
        try{
            console.log("seeding...")
            

            for (let i = 0; i < 100; i++) {
                await db.gepek.create({
                    data:{
                        nev:faker.helpers.arrayElement(['Váll gép', 'Mell gép', 'Has gép','Hát gép']),
                        sorozatszam:faker.number.int({
                            min:100000,
                            max:1000000,

                        }),
                        vasarlas_ideje:faker.date.soon(),
                        edzoteremId:faker.number.int({
                            min:1,
                            max:10,
                        })
                    }

                    
                })
                
            }

            for (let i = 0; i < 1000; i++) {
                await db.edzoterem.create({
                    data:{
                        cim:faker.location.streetAddress(),
                        nev:faker.company.name(),
                        napi_jegy: faker.number.int({
                            min:1000,
                            max:5000,
                            multipleOf:500,
                        }),
                        havi_berlet: faker.number.int({
                            min:10000,
                            max:50000,
                            multipleOf:500
                        })
                    }
                })
                
            }
        }finally{
            db.$disconnect();
        }
    }

    main()