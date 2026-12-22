'use client';
// Будь-яка кнопка запису на сайті. Передає в Booking те, що людина вже обрала: послугу, лікарку, день і час.
export const openBooking = (detail = {}) => window.dispatchEvent(new CustomEvent('zapys', { detail }));
export default function Book({ service, doctor, date, t, children, ...rest }) {
  return <button type="button" onClick={() => openBooking({ service, doctor, date, t })} {...rest}>{children}</button>;
}
