import { test } from 'node:test'
import assert from 'node:assert/strict'
import { admitTicket } from './ticket-admission.js'

const input = { id: 't1', eventId: 'e1', name: 'Invitado ficticio', code: 'PASE-01', checkedIn: false }

test('Pase QR: registra el primer ingreso y rechaza el segundo con el mismo código', () => {
  const first = admitTicket([input], 'e1', ' pase-01 ')
  assert.equal(first.ticket.checkedIn, true)
  assert.equal(input.checkedIn, false)
  const second = admitTicket([first.ticket], 'e1', 'PASE-01')
  assert.match(second.error, /segundo ingreso/)
  assert.equal(second.ticket, undefined)
})

test('Pase QR: un código no permite entrar a otro evento', () => {
  const result = admitTicket([input], 'e2', 'PASE-01')
  assert.match(result.error, /no corresponde a este evento/)
  assert.equal(input.checkedIn, false)
})
