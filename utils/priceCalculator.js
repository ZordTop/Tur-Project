// ============================================================================
// utils/priceCalculator.js — расчёт групповой стоимости тура
// ============================================================================
//
// НАЗНАЧЕНИЕ
// Переиспользуемая функция calculateBookingPrice(tour, touristsCount) для
// бэкенда (tours.js, server.js) и фронтенда (main.js).
//
// Формула:
//   roomsCount   = ceil(touristsCount / 2)        — до 2 чел. в номере
//   flightsTotal = flight_price × touristsCount    — перелёт на каждого
//   hotelTotal   = hotel_price × roomsCount        — отель за каждый номер
//   transferTotal= transfer_price                  — фикс на группу
//   insuranceTotal= 5 000 × touristsCount          — медстраховка на каждого
//   finalTotalPrice = flightsTotal + hotelTotal + transferTotal + insuranceTotal

const INSURANCE_PRICE = 5000;

/**
 * Рассчитывает стоимость группового бронирования.
 * @param {object} tour — объект тура с полями flight_price, hotel_price, transfer_price
 * @param {number|string} touristsCount — количество туристов (1–10)
 * @returns {{ touristsCount: number, roomsCount: number, flightsTotal: number, hotelTotal: number, transferTotal: number, insuranceTotal: number, finalTotalPrice: number }}
 */
function calculateBookingPrice(tour, touristsCount) {
  const n = Math.max(1, parseInt(touristsCount, 10) || 1);
  const roomsCount = Math.ceil(n / 2);
  const flightsTotal = Number(tour.flight_price) * n;
  const hotelTotal = Number(tour.hotel_price) * roomsCount;
  const transferTotal = Number(tour.transfer_price);
  const insuranceTotal = INSURANCE_PRICE * n;
  const finalTotalPrice = flightsTotal + hotelTotal + transferTotal + insuranceTotal;

  return {
    touristsCount: n,
    roomsCount,
    flightsTotal,
    hotelTotal,
    transferTotal,
    insuranceTotal,
    finalTotalPrice,
  };
}

module.exports = { calculateBookingPrice, INSURANCE_PRICE };
