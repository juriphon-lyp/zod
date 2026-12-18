
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { Equipment, equipments } from './equipments.data.js';

const TYPES = ['camera', 'laptop', 'sensor', 'projector'];
const STATUSES = ['available', 'borrowed', 'repair'];

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  private validate(input: Record<string, unknown>, partial = false) {
    const allowed = [
      'name',
      'type',
      'status',
      'pricePerDay',
      'year',
    ];

    for (const key of Object.keys(input)) {
      if (!allowed.includes(key)) {
        throw new BadRequestException(`ไม่อนุญาตให้ส่ง ${key}`);
      }
    }

    if (!partial) {
      for (const key of allowed) {
        if (!(key in input)) {
          throw new BadRequestException(`กรุณาระบุ ${key}`);
        }
      }
    }

    if ('name' in input) {
      if (
        typeof input.name !== 'string' ||
        input.name.trim().length < 1 ||
        input.name.length > 120
      ) {
        throw new BadRequestException('name ต้องมีความยาว 1-120 อักขระ');
      }
    }

    if ('type' in input && !TYPES.includes(input.type as string)) {
      throw new BadRequestException('type ไม่ถูกต้อง');
    }

    if ('status' in input && !STATUSES.includes(input.status as string)) {
      throw new BadRequestException('status ไม่ถูกต้อง');
    }

    if ('pricePerDay' in input) {
      if (
        !Number.isInteger(input.pricePerDay) ||
        (input.pricePerDay as number) < 0 ||
        (input.pricePerDay as number) > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็ม 0-5000');
      }
    }

    if ('year' in input) {
      if (
        !Number.isInteger(input.year) ||
        (input.year as number) < 2550 ||
        (input.year as number) > 2569
      ) {
        throw new BadRequestException('year ต้องเป็นจำนวนเต็ม 2550-2569');
      }
    }

    if (partial && Object.keys(input).length === 0) {
      throw new BadRequestException('กรุณาระบุข้อมูลที่ต้องการแก้ไข');
    }
  }

  findAll(
    type: string | undefined,
    status: string | undefined,
    page: number,
    limit: number,
  ) {
    if (type && !TYPES.includes(type)) {
      throw new BadRequestException('type ไม่ถูกต้อง');
    }

    if (status && !STATUSES.includes(status)) {
      throw new BadRequestException('status ไม่ถูกต้อง');
    }

    const filtered = this.items.filter((item) => {
      return (
        (!type || item.type === type) &&
        (!status || item.status === status)
      );
    });

    const start = (page - 1) * limit;

    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(q: string) {
    const keyword = q.toLowerCase();

    return {
      data: this.items.filter((item) =>
        item.name.toLowerCase().includes(keyword),
      ),
    };
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((item) => item.id === id);

    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return equipment;
  }

  create(input: Record<string, unknown>): Equipment {
    this.validate(input);

    const equipment = {
      id: this.nextId++,
      ...(input as Omit<Equipment, 'id'>),
    };

    this.items.push(equipment);
    return equipment;
  }

  update(
    id: number,
    input: Record<string, unknown>,
  ): Equipment {
    const equipment = this.findOne(id);

    this.validate(input, true);

    Object.assign(equipment, input);

    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);

    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
