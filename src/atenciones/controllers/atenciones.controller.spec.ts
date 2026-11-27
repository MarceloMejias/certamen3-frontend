import { Test, TestingModule } from '@nestjs/testing';
import { AtencionesController } from './atenciones.controller';
import { AtencionesService } from '../services/atenciones.service';
import { AtencionesMapper } from '../mappers/atenciones.mapper';
import { AtencionApiDto } from '../dtos/atencion-api.dto';

describe('AtencionesController', () => {
  let controller: AtencionesController;
  let service: jest.Mocked<Pick<AtencionesService, 'obtenerTodas' | 'obtenerPorId'>>;

  const mockApiItem: AtencionApiDto = {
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
    service = {
      obtenerTodas: jest.fn().mockResolvedValue([mockApiItem]),
      obtenerPorId: jest.fn().mockResolvedValue(mockApiItem),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AtencionesController],
      providers: [
        AtencionesMapper,
        { provide: AtencionesService, useValue: service },
      ],
    }).compile();

    controller = module.get<AtencionesController>(AtencionesController);
  });

  it('obtenerAtenciones retorna listado simplificado mediante el mapper', async () => {
    const result = await controller.obtenerAtenciones();
    expect(result).toEqual([
      {
        id: 'AT-101',
        paciente: 'C. Valenzuela',
        medico: 'R. Munoz',
        especialidad: 'cardiologia',
        fechaHora: '2026-12-01T09:30:00Z',
        prevision: 'FONASA',
        copago: 9000,
        estado: 'CONFIRMADA',
      },
    ]);
  });

  it('obtenerAtencionPorId retorna detalle simplificado mediante el mapper', async () => {
    const result = await controller.obtenerAtencionPorId('AT-101');
    expect(service.obtenerPorId).toHaveBeenCalledWith('AT-101');
    expect(result.copago).toBe(9000);
    expect(result).not.toHaveProperty('pacienteRut');
  });
});
