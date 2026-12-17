import './Nut.scss'

import { Component, Props } from '@tooooools/ui'
import { $ } from '@tooooools/ui/state'
import rawPublicSvgAsset from '/favicons/icon.svg?raw'

export default class Nut extends Component {
  static props = {
    speed: [Props.number, Props.Signal]
  }

  $speed = $(this.props.speed ?? 1)

  template () {
    return (
      <section
        class='nut'
        style={{ '--speed': this.$speed }}
        innerHTML={rawPublicSvgAsset}
      />
    )
  }
}
