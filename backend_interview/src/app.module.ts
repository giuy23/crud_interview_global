import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres', // CAMBIAR A postgres AL CREAR LA IMAGEN DEL DOCKER
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'productsdb',
      autoLoadEntities: true,
      synchronize: true,
    }),
    ProductsModule,
  ],
})
export class AppModule {}
