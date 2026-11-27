import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import {
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { of, throwError } from 'rxjs';
import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { AtencionesService } from './atenciones.service';
import { AtencionApiDto } from '../dtos/atencion-api.dto';

describe('AtencionesService', () => {
  let service: AtencionesService;
  let httpService: jest.Mocked<Pick<HttpService, 'get'>>;

  const sampleAtencion: AtencionApiDto = {
    id: 'AT-101',
    pacienteRut: '19876543-2',
    pacienteNombre: 'Constanza',
    pacienteApellido: 'Valenzuela',
    medicoNombre: 'Roberto',
    medicoApellido: 'Munoz',
    especialidad: 'CARDIOLOGIA',
    fechaHora: '2026-12-01T09:30:00Z',
    prevision: 'FONASA',
    valorConsulta: 45000,
    estado: 'CONFIRMADA',
    boxAtencion: 'Box 304 - Piso 3',
    observacionesInternas: 'Paciente con antecedentes de hipertensión arterial',
    sucursal: 'Clínica Viña del Mar',
    codigoArancelario: 'CARD-01-FON',
  };

  beforeEach(async () => {
    httpService = {
      get: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AtencionesService,
        { provide: HttpService, useValue: httpService },
      ],
    }).compile();

    service = module.get<AtencionesService>(AtencionesService);
  });

  it('obtenerTodas retorna el arreglo de atenciones desde Mockoon', async () => {
    const axiosResponse = {
      data: [sampleAtencion],
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {} as InternalAxiosRequestConfig,
    } as AxiosResponse<AtencionApiDto[]>;

    httpService.get.mockReturnValue(of(axiosResponse));

    const result = await service.obtenerTodas();
    expect(result).toEqual([sampleAtencion]);
  });

  it('obtenerTodas lanza InternalServerErrorException si Mockoon falla', async () => {
    httpService.get.mockReturnValue(
      throwError(() => new Error('connect ECONNREFUSED 127.0.0.1:3001')),
    );

    await expect(service.obtenerTodas()).rejects.toThrow(
      InternalServerErrorException,
    );
  });

  it('obtenerPorId lanza NotFoundException cuando Mockoon responde 404', async () => {
    const axios404 = new AxiosError(
      'Request failed with status code 404',
      'ERR_BAD_REQUEST',
      {} as InternalAxiosRequestConfig,
      {},
      {
        data: { statusCode: 404, message: 'No encontrada', error: 'Not Found' },
        status: 404,
        statusText: 'Not Found',
        headers: {},
        config: {} as InternalAxiosRequestConfig,
      },
    );

    httpService.get.mockReturnValue(throwError(() => axios404));

    await expect(service.obtenerPorId('AT-999')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('obtenerPorId lanza InternalServerErrorException cuando Mockoon está caído o da 500', async () => {
    httpService.get.mockReturnValue(
      throwError(() => new Error('connect ECONNREFUSED 127.0.0.1:3001')),
    );

    await expect(service.obtenerPorId('AT-101')).rejects.toThrow(
      InternalServerErrorException,
    );
  });
});
