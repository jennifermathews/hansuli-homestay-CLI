const WHATSAPP_NUMBER = '919012505280';

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  window.open(buildWhatsAppUrl(message), '_blank');
}

export function buildBookingMessage(data: {
  name?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  roomPreference?: string;
  mealPlan?: string;
  specialRequests?: string;
}): string {
  let msg = `Hello Hansuli Homestay!\n\nI would like to make a booking enquiry.\n`;
  if (data.name) msg += `\nName: ${data.name}`;
  if (data.checkIn) msg += `\nCheck-in: ${data.checkIn}`;
  if (data.checkOut) msg += `\nCheck-out: ${data.checkOut}`;
  if (data.guests) msg += `\nGuests: ${data.guests}`;
  if (data.roomPreference) msg += `\nRoom Preference: ${data.roomPreference}`;
  if (data.mealPlan) msg += `\nMeal Plan: ${data.mealPlan}`;
  if (data.specialRequests) msg += `\nSpecial Requests: ${data.specialRequests}`;
  msg += `\n\nPlease confirm availability. Thank you!`;
  return msg;
}

export function buildRoomBookingMessage(roomName: string, roomType: string): string {
  return `Hello Hansuli Homestay!\n\nI am interested in booking the *${roomName}* (${roomType}) room.\n\nPlease share availability and booking details.\n\nThank you!`;
}

export function buildTrekEnquiryMessage(data: {
  name?: string;
  trekName: string;
  groupSize?: number;
  preferredDates?: string;
  specialRequirements?: string;
}): string {
  let msg = `Hello Hansuli Homestay!\n\nI am interested in the *${data.trekName}* trek.\n`;
  if (data.name) msg += `\nName: ${data.name}`;
  if (data.groupSize) msg += `\nGroup Size: ${data.groupSize}`;
  if (data.preferredDates) msg += `\nPreferred Dates: ${data.preferredDates}`;
  if (data.specialRequirements) msg += `\nSpecial Requirements: ${data.specialRequirements}`;
  msg += `\n\nPlease share details. Thank you!`;
  return msg;
}

export function buildContactMessage(data: {
  name: string;
  phone?: string;
  subject: string;
  message: string;
}): string {
  return `Hello Hansuli Homestay!\n\nName: ${data.name}${data.phone ? `\nPhone: ${data.phone}` : ''}\nSubject: ${data.subject}\n\nMessage:\n${data.message}\n\nThank you!`;
}

export function buildMenuOrderMessage(items: string[]): string {
  return `Hello Hansuli Homestay!\n\nI would like to pre-order the following items:\n\n${items.map((item, i) => `${i + 1}. ${item}`).join('\n')}\n\nPlease confirm. Thank you!`;
}

export function buildGeneralEnquiry(): string {
  return `Hello Hansuli Homestay!\n\nI would like to know more about your property and available rooms.\n\nThank you!`;
}
