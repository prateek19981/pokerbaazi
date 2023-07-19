import { useCallback, useEffect, useRef, useState } from 'react'
import { Controller } from '../../../../services'
import { HandHistory } from '../../../../typings'

interface Props {
  eventHandler: (event: string, params: any, animate: boolean) => void
  handDetails: HandHistory
  tableInitialised: boolean
}

interface Response {
  playing: boolean
  flopList: string[]
  disableNextAction: boolean
  disablePrevAction: boolean
  currentFlopIndex: number
  controller: Controller
}

export const useGameControls = (props: Props): Response => {
  const { eventHandler, handDetails, tableInitialised } = props

  const controller = useRef<Controller>(new Controller()).current
  const [playing, setPlaying] = useState(false)
  const [currentFlopIndex, setCurrentFlopIndex] = useState(-1)

  const [flopList, setFlopList] = useState<string[]>([])
  const [disableNextAction, setDisableNextAction] = useState(true)
  const [disablePrevAction, setDisablePrevAction] = useState(true)

  const handleEvent = useCallback((type: string, event: string, params: any, animate: boolean) => {
    if (type === 'control') {
      if (event === 'play') {
        setPlaying(params)
        if (!params) {
          eventHandler('table-player-hide-turn', { }, true)
        }
      } else if (event === 'flop-list') {
        setFlopList(params)
      } else if (event === 'flop-index') {
        setCurrentFlopIndex(params)
      } else if (event === 'disable-next-action') {
        setDisableNextAction(params)
      } else if (event === 'disable-prev-action') {
        setDisablePrevAction(params)
      }
    } else if (type === 'animation') {
      eventHandler(event, params, animate)
    }
  }, [])

  useEffect(() => {
    controller.onMount(handleEvent)
    return controller.onUmount
  }, [])

  useEffect(() => {
    if (tableInitialised) {
      controller.initNewHand(handDetails)
    }
  }, [handDetails, tableInitialised])

  return {
    playing,
    currentFlopIndex,
    disableNextAction,
    disablePrevAction,
    flopList,
    controller,
  }
}
