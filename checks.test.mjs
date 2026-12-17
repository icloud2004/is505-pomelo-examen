import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Script} from 'node:vm'
import {budgetStatus, usagePercent} from './rules.js'
const html = readFileSync('timer.html', 'utf8')
const scripts = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g), m => m[1])
test('La interfaz contiene scripts válidos', () => {
  assert.ok(scripts.length > 0)
  for (const content of scripts) new Script(content)
})
test('La cuenta atrás redondea hacia arriba y el tiempo extra hacia abajo', () => {
  const source = scripts[0].split('const pad = ')[1].split('let lastDigits')[0]
  const fmt = new Script('const pad = ' + source + '\nfmt').runInNewContext({}, {timeout: 1000})
  assert.equal(fmt(1500000, false), '25:00')
  assert.equal(fmt(59999, false), '01:00')
  assert.equal(fmt(59999, true), '00:59')
  assert.equal(fmt(0, false), '00:00')
  assert.match(html, /id="digits"/)
})
test('El estado del presupuesto refleja el avance de las horas', () => {
  assert.equal(usagePercent(45, 10), 8)
  assert.equal(budgetStatus(79).label, 'Dentro del presupuesto')
  assert.equal(budgetStatus(80).label, 'Cerca del límite')
  assert.equal(budgetStatus(101).label, 'Presupuesto superado')
})
