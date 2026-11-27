import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { AtencionesService } from '../services/atenciones.service';
import { AtencionesMapper } from '../mappers/atenciones.mapper';
import { AtencionResponseDto } from '../dtos/atencion-response.dto';

@Controller('atenciones')
export class AtencionesController {
  constructor(
    private readonly atencionesService: AtencionesService,
    private readonly atencionesMapper: AtencionesMapper,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async obtenerAtenciones(): Promise<AtencionResponseDto[]> {
    const atenciones = await this.atencionesService.obtenerTodas();
    return this.atencionesMapper.toResponseDtoList(atenciones);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async obtenerAtencionPorId(
    @Param('id') id: string,
  ): Promise<AtencionResponseDto> {
    const atencion = await this.atencionesService.obtenerPorId(id);
    return this.atencionesMapper.toResponseDto(atencion);
  }
}
