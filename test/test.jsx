/* global __VERSION__ */

import '/test/test.scss'

import { render } from '@tooooools/ui'
import { $ } from '@tooooools/ui/state'
import { Range } from '@tooooools/ui/components'
import Nut from '/components/Nut'

console.log('Hello from test.jsx')
console.log(`${__VERSION__}-${import.meta.env.MODE}`)

const $speed = $(1)

render(
  <main id='App'>
    <Nut speed={$speed} />
    <Range
      class='speed-range'
      value={$speed}
      min={0}
      max={2}
      step={0.1}
    />
  </main>
)
