import { Injectable } from '@nestjs/common';
import { AtencionApiDto } from '../dtos/atencion-api.dto';
import { AtencionResponseDto } from '../dtos/atencion-response.dto';

@Injectable()
export class AtencionesMapper {
  toResponseDto(apiDto: AtencionApiDto): AtencionResponseDto {
    const response = new AtencionResponseDto();
    response.id = apiDto.id;
    response.paciente = this.formatearNombre(
      apiDto.pacienteNombre,
      apiDto.pacienteApellido,
    );
    response.medico = this.formatearNombre(
      apiDto.medicoNombre,
      apiDto.medicoApellido,
    );
    response.especialidad = apiDto.especialidad.trim().toLowerCase();
    response.fechaHora = apiDto.fechaHora;
    response.prevision = apiDto.prevision;
    response.copago = this.calcularCopago(
      apiDto.valorConsulta,
      apiDto.prevision,
    );
    response.estado = apiDto.estado;

    return response;
  }

  toResponseDtoList(apiDtos: AtencionApiDto[]): AtencionResponseDto[] {
    return apiDtos.map((item) => this.toResponseDto(item));
  }

  private formatearNombre(nombre: string, apellido: string): string {
    const nombreLimpio = (nombre ?? '').trim();
    const apellidoLimpio = (apellido ?? '').trim();
    const inicial = nombreLimpio.charAt(0).toUpperCase();
    return `${inicial}. ${apellidoLimpio}`;
  }

  private calcularCopago(valorConsulta: number, prevision: string): number {
    const previsionNormalizada = (prevision ?? '').trim().toUpperCase();

    switch (previsionNormalizada) {
      case 'FONASA':
        return Math.round(valorConsulta * 0.2);
      case 'ISAPRE':
        return Math.round(valorConsulta * 0.3);
      case 'PARTICULAR':
        return Math.round(valorConsulta * 1.0);
      default:
        return Math.round(valorConsulta);
    }
  }
}
