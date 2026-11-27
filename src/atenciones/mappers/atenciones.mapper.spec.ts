import { AtencionesMapper } from './atenciones.mapper';
import { AtencionApiDto } from '../dtos/atencion-api.dto';

describe('AtencionesMapper', () => {
  let mapper: AtencionesMapper;

  beforeEach(() => {
    mapper = new AtencionesMapper();
  });

  const baseApiDto: AtencionApiDto = {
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

  it('debe eliminar campos sensibles/internos y transformar datos para FONASA (20%)', () => {
    const result = mapper.toResponseDto(baseApiDto);

    expect(result).toEqual({
      id: 'AT-101',
      paciente: 'C. Valenzuela',
      medico: 'R. Munoz',
      especialidad: 'cardiologia',
      fechaHora: '2026-12-01T09:30:00Z',
      prevision: 'FONASA',
      copago: 9000,
      estado: 'CONFIRMADA',
    });

    expect(result).not.toHaveProperty('pacienteRut');
    expect(result).not.toHaveProperty('boxAtencion');
    expect(result).not.toHaveProperty('observacionesInternas');
    expect(result).not.toHaveProperty('sucursal');
    expect(result).not.toHaveProperty('codigoArancelario');
    expect(result).not.toHaveProperty('valorConsulta');
  });

  it('debe calcular copago del 30% para ISAPRE', () => {
    const result = mapper.toResponseDto({
      ...baseApiDto,
      id: 'AT-102',
      prevision: 'ISAPRE',
      valorConsulta: 60000,
    });
    expect(result.copago).toBe(18000);
  });

  it('debe calcular copago del 100% para PARTICULAR', () => {
    const result = mapper.toResponseDto({
      ...baseApiDto,
      id: 'AT-103',
      prevision: 'PARTICULAR',
      valorConsulta: 50000,
    });
    expect(result.copago).toBe(50000);
  });
});
