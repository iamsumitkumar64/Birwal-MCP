import { HttpException, HttpStatus } from '@nestjs/common';

export class TodoNotFoundException extends HttpException {
  constructor(id?: string) {
    super(
      {
        statusCode: HttpStatus.NOT_FOUND,
        message: id ? `Todo with ID "${id}" not found` : 'Todo not found',
      },
      HttpStatus.NOT_FOUND,
    );
  }
}
