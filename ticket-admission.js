export function admitTicket(tickets, eventId, code) {
  const normalized = code.trim().toUpperCase()
  const ticket = tickets.find(item => item.eventId === eventId && item.code.toUpperCase() === normalized)
  if (!ticket) return { error: 'El código no corresponde a este evento.' }
  if (ticket.checkedIn) return { error: 'Esta entrada ya se utilizó. Se rechazó el segundo ingreso.' }
  return { ticket: { ...ticket, checkedIn: true } }
}
