import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AtencionesController } from './controllers/atenciones.controller';
import { AtencionesService } from './services/atenciones.service';
import { AtencionesMapper } from './mappers/atenciones.mapper';

@Module({
  imports: [HttpModule],
  controllers: [AtencionesController],
  providers: [AtencionesService, AtencionesMapper],
})
export class AtencionesModule {}
