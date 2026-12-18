
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { EquipmentsService } from './equipments.service.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(
    private readonly equipmentsService: EquipmentsService,
  ) {}

  // GET /v1/equipments
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1');
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > 50
    ) {
      throw new BadRequestException('limit ต้องอยู่ระหว่าง 1-50');
    }

    return this.equipmentsService.findAll(
      type,
      status,
      pageNumber,
      limitNumber,
    );
  }

  // GET /v1/equipments/search?q=
  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('กรุณาระบุคำค้น q');
    }

    return this.equipmentsService.search(q);
  }

  // GET /v1/equipments/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // POST /v1/equipments
  @Post()
  create(@Body() body: Record<string, unknown>) {
    return this.equipmentsService.create(body);
  }

  // PATCH /v1/equipments/:id
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Record<string, unknown>,
  ) {
    return this.equipmentsService.update(id, body);
  }

  // DELETE /v1/equipments/:id
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
