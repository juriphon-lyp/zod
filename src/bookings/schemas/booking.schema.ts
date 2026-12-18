
import { z } from 'zod';

// ตรวจสอบห้องประชุม
export const BookingRoomSchema = z.enum([
  'R301',
  'R302',
  'R401',
  'R402',
]);

// ตรวจสอบวันที่
const BookingDateSchema = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}$/,
    'date ต้องอยู่ในรูปแบบ YYYY-MM-DD',
  )
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, 'date ต้องเป็นวันที่จริง');

// Schema พื้นฐานของรายการจอง
const BookingFieldsSchema = z.object({
  room: BookingRoomSchema,

  bookedBy: z.string()
    .trim()
    .min(1, 'bookedBy ต้องมีอย่างน้อย 1 ตัวอักษร')
    .max(80, 'bookedBy ต้องไม่เกิน 80 ตัวอักษร'),

  date: BookingDateSchema,

  startHour: z.number()
    .int('startHour ต้องเป็นจำนวนเต็ม')
    .min(8, 'startHour ต้องอยู่ระหว่าง 8-18')
    .max(18, 'startHour ต้องอยู่ระหว่าง 8-18'),

  hours: z.number()
    .int('hours ต้องเป็นจำนวนเต็ม')
    .min(1, 'hours ต้องอยู่ระหว่าง 1-4')
    .max(4, 'hours ต้องอยู่ระหว่าง 1-4'),
});

// Schema สำหรับสร้างรายการจอง
export const CreateBookingSchema =
  BookingFieldsSchema
    .strict()
    .refine(
      (data) => data.startHour + data.hours <= 20,
      {
        message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20:00 น.',
        path: ['hours'],
      },
    );

// Schema สำหรับแก้ไขรายการจอง
export const UpdateBookingSchema =
  BookingFieldsSchema
    .partial()
    .strict()
    .refine(
      (data) =>
        data.startHour === undefined ||
        data.hours === undefined ||
        data.startHour + data.hours <= 20,
      {
        message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20:00 น.',
        path: ['hours'],
      },
    );

// Schema สำหรับค้นหารายการจอง
export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),

  date: BookingDateSchema.optional(),

  page: z.coerce.number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),

  limit: z.coerce.number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
}).strict();

// Schema สำหรับค้นหาชื่อผู้จอง
export const SearchBookingsSchema = z.object({
  q: z.string()
    .trim()
    .min(1, 'กรุณาระบุคำค้น q'),
}).strict();

// DTO
export type CreateBookingDto =
  z.infer<typeof CreateBookingSchema>;

export type UpdateBookingDto =
  z.infer<typeof UpdateBookingSchema>;

export type QueryBookingsDto =
  z.infer<typeof QueryBookingsSchema>;

export type SearchBookingsDto =
  z.infer<typeof SearchBookingsSchema>;
