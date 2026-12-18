
import { Module } from '@nestjs/common';
import { EquipmentsModule } from './equipments/equipments.module.js';
import { MenusModule } from './menus/menus.module.js';
import { BookingsModule } from './bookings/bookings.module.js';

@Module({
  imports: [
    EquipmentsModule,
    MenusModule,
    BookingsModule,
  ],
})
export class AppModule {}
