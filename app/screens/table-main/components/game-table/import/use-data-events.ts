import { useRef, useState, useCallback, useEffect } from 'react'
import { onSnapshot } from 'mobx-state-tree'
import get from 'lodash/get'

const useRefs = (initialValue = []) => {
  const refs = useRef(initialValue).current

  const set = useCallback((ref, index) => {
    refs[index] = ref
  }, [])

  const get = useCallback(index => {
    return refs[index] || null
  }, [])

  return {
    refs,
    get,
    set,
  }
}

interface UserActions {
  callAmount?: number
  check?: boolean
  fold?: boolean
  raised?: { max: number; min: number }
}

export const useDataEvents = ({ table, userId }) => {
  const [showUserActions, setShowUserActions] = useState<boolean>(false)
  const [showUserRaiseAction, setShowUserRaiseAction] = useState<boolean>(false)
  const seatId = useRef<number>(-1)
  const userActions = useRef<UserActions>({}).current

  const openCardsRef = useRef(null)
  const moveChipsRef = useRef(null)
  const playerImagesRefs = useRefs()
  const playerBadgesRefs = useRefs()

  const showRaiseSlider = useRef(() => {
    setShowUserRaiseAction(true)
  }).current

  const hideRaiseSlider = useRef(() => {
    setShowUserRaiseAction(false)
  }).current

  const hideUserActions = useRef(() => {
    setShowUserActions(false)
    setShowUserRaiseAction(false)
  }).current

  const userJoinGameHandler = useRef(data => {
    if (data && data.playerId === userId) {
      seatId.current = data.seatId
    }
  }).current

  const userTurnRemainingTimeHandler = data => {
    const userTurn = data && +data.whoseTurn === seatId.current
    if (userTurn) {
      const userTurnOptions = data.userTurnOptions
      if (userTurnOptions) {
        userActions.callAmount = userTurnOptions.callAmount
        userActions.check = userTurnOptions.check
        userActions.fold = userTurnOptions.fold
        userActions.raised = userTurnOptions.raised
      }
    }
    setShowUserActions(userTurn)
  }

  const onOpenCards = (time, { cards }) => {
    if (openCardsRef.current) {
      openCardsRef.current.openCards(time, cards)
    }
  }

  const onResetGameTableConfig = () => {
    if (openCardsRef.current) {
      openCardsRef.current.reset(0)
    }
  }

  const onShowWinning = ({ winnerInfo }) => {
    if (openCardsRef.current && winnerInfo) {
      const bestHandCards = []

      winnerInfo.forEach(el => {
        if (el.bestHandCards) {
          el.bestHandCards.forEach(card => {
            if (!bestHandCards.includes(card)) {
              bestHandCards.push(card)
            }
          })
        }
      })

      openCardsRef.current.highlightCards(0, bestHandCards)
    }
  }

  useEffect(() => {
    if (!!table && table.seatInfoDataList) {
      onSnapshot(table.seatInfoDataList, (newSnapshopt: any[]) => {
        if (newSnapshopt) {
          newSnapshopt.forEach(user => {
            playerImagesRefs.get(user.seatId).setUser(0, user)
            playerBadgesRefs.get(user.seatId).setUser(0, user)
          })
        }
      })
    }
  }, [get(table, 'seatInfoDataList')])

  const onResetUserActionBadge = params => {
    // console.tron.log('onResetUserActionBadge', params)
  }

  const onInitialCaption = params => {
    // console.tron.log('onInitialCaption', params)
  }

  const onShiftSeats = params => {
    // console.tron.log('params', params)
  }

  const dataEvents = [
    {
      eventName: 'userJoinGame',
      handler: userJoinGameHandler,
    },
    {
      eventName: 'userTurnRemainingTime',
      handler: userTurnRemainingTimeHandler,
    },
    {
      eventName: 'revealCards',
      handler: params => onOpenCards(0, params),
    },
    {
      eventName: 'showStaticTableCards',
      handler: params => onOpenCards(null, params),
    },
    {
      eventName: 'showWinning',
      handler: onShowWinning,
    },
    {
      eventName: 'resetGameTableConfig',
      handler: onResetGameTableConfig,
    },
    {
      eventName: 'shiftSeats',
      handler: onShiftSeats,
    },
    {
      eventName: 'resetUserActionBadge',
      handler: onResetUserActionBadge,
    },
    {
      eventName: 'initialCaption',
      handler: onInitialCaption,
    },
  ]

  return {
    dataEvents,
    refs: {
      openCards: openCardsRef,
      moveChips: moveChipsRef,
      playerImages: playerImagesRefs,
      playerBadges: playerBadgesRefs,
    },
    userActions,
    showUserActions,
    showUserRaiseAction,
    showRaiseSlider,
    hideRaiseSlider,
    hideUserActions,
  }
}
