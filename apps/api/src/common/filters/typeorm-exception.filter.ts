import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { QueryFailedError } from 'typeorm';

interface ErrorMysql {
  code?: string;
}

@Catch(QueryFailedError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const error = exception.driverError as ErrorMysql;

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Error interno de base de datos';

    switch (error.code) {
      case 'ER_DUP_ENTRY':
        status = HttpStatus.CONFLICT;
        message = 'Ya existe un registro con esos datos';
        break;
      case 'ER_NO_REFERENCED_ROW_2':
        status = HttpStatus.BAD_REQUEST;
        message = 'El almacén o la bodega indicada no existe';
        break;
      case 'ER_ROW_IS_REFERENCED_2':
        status = HttpStatus.CONFLICT;
        message = 'No se puede eliminar: tiene registros asociados';
        break;
    }

    response.status(status).json({ statusCode: status, message });
  }
}