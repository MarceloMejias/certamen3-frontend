import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { isAxiosError } from 'axios';
import { AtencionApiDto } from '../dtos/atencion-api.dto';

@Injectable()
export class AtencionesService {
  private readonly logger = new Logger(AtencionesService.name);
  private readonly baseUrl =
    process.env.MOCKOON_API_URL ?? 'http://localhost:3001/api/atenciones';

  constructor(private readonly httpService: HttpService) {}

  async obtenerTodas(): Promise<AtencionApiDto[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionApiDto[]>(this.baseUrl),
      );
      return response.data;
    } catch (error) {
      this.logger.error(
        'Fallo al obtener el listado de atenciones desde la API central',
      );
      throw new InternalServerErrorException(
        'Error interno al comunicarse con el sistema hospitalario central',
      );
    }
  }

  async obtenerPorId(id: string): Promise<AtencionApiDto> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionApiDto>(
          `${this.baseUrl}/${encodeURIComponent(id)}`,
        ),
      );
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException(
          `Atención médica con identificador ${id} no encontrada`,
        );
      }

      this.logger.error(
        `Fallo al consultar la atención ${id} en la API central`,
      );
      throw new InternalServerErrorException(
        'Error interno al comunicarse con el sistema hospitalario central',
      );
    }
  }
}
