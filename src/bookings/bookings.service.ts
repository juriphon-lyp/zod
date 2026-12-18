
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Booking, bookings } from './bookings.data.js';

import {
  type CreateBookingDto,
  type UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  // GET /v1/bookings
  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      return (
        (!room || item.room === room) &&
        (!date || item.date === date)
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

  // GET /v1/bookings/search
  search(q: string) {
    const keyword = q.toLowerCase();

    return {
      data: this.items.filter((item) =>
        item.bookedBy.toLowerCase().includes(keyword),
      ),
    };
  }

  // GET /v1/bookings/:id
  findOne(id: number): Booking {
    const booking = this.items.find(
      (item) => item.id === id,
    );

    if (!booking) {
      throw new NotFoundException(
        `ไม่พบรายการจองรหัส ${id}`,
      );
    }

    return booking;
  }

  // POST /v1/bookings
  create(input: CreateBookingDto): Booking {
    const booking: Booking = {
      id: this.nextId++,
      ...input,
    };

    this.items.push(booking);

    return booking;
  }

  // PATCH /v1/bookings/:id
  update(
    id: number,
    input: UpdateBookingDto,
  ): Booking {
    const booking = this.findOne(id);

    Object.assign(booking, input);

    return booking;
  }

  // DELETE /v1/bookings/:id
  remove(id: number): void {
    const booking = this.findOne(id);

    this.items.splice(
      this.items.indexOf(booking),
      1,
    );
  }
}
