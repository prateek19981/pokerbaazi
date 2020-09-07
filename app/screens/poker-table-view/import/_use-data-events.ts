import { useCallback, useRef, useState } from 'react'

const newAnimationEvent = [
  'showStaticBackCards',
  'staticTableCards',
  'tableChips',
  'seatInfo',
  'potInfo',
  'showSpinner',
  'gameInitData',
  'totalPotInfo',
  'collectTableChips',
  'dealCards',
  'stopSpinner',
  'betChips',
  'advancePlayerAction',
  'lastUserTurnDetails',
  'playerStateChange',
  'resetGameTable',
  'roundStop',
  'showChatMessage',
  'showSmiley',
  'showRit',
  'showStraddle',
  'winnerBalance',
  'winnerInfo',
  'autoMuckCards',
  'leaveSeat',
  'revealCards',
  'userJoinGame',
]

const useRefs = (initialValue = []) => {
  const refs = useRef(initialValue).current

  const set = useCallback((ref, index) => {
    refs[index] = ref
  }, [refs])

  const get = useCallback(index => {
    return refs[index] || null
  }, [refs])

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

export const _useDataEvents = ({ table, userId }) => {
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
    const userTurn = data && +data.seatId === seatId.current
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

    if (moveChipsRef.current) {
      moveChipsRef.current.reset(0)
    }

    for (let index = 0; index < 8; index++) {
      playerBadgesRefs.get(index).setTurn(0, 'none')
      playerImagesRefs.get(index).setStatus(0, 'none')
      playerBadgesRefs.get(index).setStatus(0, 'none')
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

    if (moveChipsRef.current) {
      moveChipsRef.current.winChips(0, winnerInfo)
    }
  }

  const onBetChips = chips => {
    if (moveChipsRef.current) {
      moveChipsRef.current.betChips(0, Array.isArray(chips) ? chips : [chips])
    }
  }

  const onShowStaticChips = chips => {
    if (moveChipsRef.current) {
      moveChipsRef.current.betChips(null, Array.isArray(chips) ? chips : [chips])
    }
  }

  const onCollectChips = () => {
    if (moveChipsRef.current) {
      moveChipsRef.current.collectChips(0)
    }
  }

  const onPotSplitAnimation = ({ potList }) => {
    if (moveChipsRef.current) {
      moveChipsRef.current.updateStacks(0, potList.slice())
    }
  }

  const onSeatInfo = ({ seatInfoDataList }) => {
    seatInfoDataList.forEach(user => {
      // playerImagesRefs.get(user.seatId).setUser(0, user)
      // playerBadgesRefs.get(user.seatId).setUser(0, user)
    })
  }

  const onLastUserTurnDetails = ({ currentUserActionInfo }) => {
    if (currentUserActionInfo) {
      const lastUserTurnAction = currentUserActionInfo.lastUserTurnAction.toLowerCase()

      playerBadgesRefs.get(currentUserActionInfo.seatId).setTurn(0, lastUserTurnAction)

      const status = lastUserTurnAction === 'fold' ? 'fold' : 'none'

      playerImagesRefs.get(currentUserActionInfo.seatId).setStatus(0, status)
      playerBadgesRefs.get(currentUserActionInfo.seatId).setStatus(0, status)
    }
  }

  const onPlayerStateChange = params => {
    console.tron.log('onPlayerStateChange', params)
  }

  const onResetUserActionBadge = params => {
    console.tron.log('onResetUserActionBadge', params)
  }

  const onInitialCaption = params => {
    // console.tron.log('onInitialCaption', params)
  }

  const onShiftSeats = params => {
    // console.tron.log('params', params)
  }

  const dataEvents = [
    { eventName: 'userJoinGame', handler: userJoinGameHandler },
    { eventName: 'seatInfo', handler: onSeatInfo },
    { eventName: 'lastUserTurnDetails', handler: onLastUserTurnDetails },
    { eventName: 'playerStateChange', handler: onPlayerStateChange },
    { eventName: 'showSpinner', handler: userTurnRemainingTimeHandler },
    { eventName: 'revealCards', handler: params => onOpenCards(0, params) },
    // { eventName: 'showStaticTableCards', handler: params => onOpenCards(null, params) },
    // { eventName: 'showWinning', handler: onShowWinning },
    // { eventName: 'resetGameTableConfig', handler: onResetGameTableConfig },
    // { eventName: 'shiftSeats', handler: onShiftSeats },
    // { eventName: 'resetUserActionBadge', handler: onResetUserActionBadge },
    // { eventName: 'initialCaption', handler: onInitialCaption },
    { eventName: 'tableChips', handler: onBetChips },
    // { eventName: 'showStaticChips', handler: onShowStaticChips },
    // { eventName: 'collectChips', handler: onCollectChips },
    // { eventName: 'potSplitAnimation', handler: onPotSplitAnimation },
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
