import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, Icon, IconCard } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { GAME_ID, GameVariantsShort, LOBBY_ID } from '@constants'

import { styles } from './table-tabs.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { CardType, getImage } from '@assets'

export interface TableTabsRef {
  setTabTimer: (index: number, time: string | number) => void
  toggleTabTimer: (index: number, showTimer: boolean) => void
  showTabCards: (index: number, cards: string[]) => void
  hideTabCards: (index: number) => void
  updateTotalPotAmount: (index: number, totalPotAmount: string, hidePot?: boolean) => void
}

export interface TableTabsProps {
  ref: ForwardedRef<TableTabsRef>
  handleOpenTable: (route: any) => void
  onJoinSimilarPress: () => void
}

const convertAmountToNonBB = (amount: string) => {
  return {
    amount: String(amount).replace('BB', ''),
    isBB: String(amount).includes('BB'),
  }
}

const getTableTabImage = (isActive: boolean, isOFC: boolean) => {
  if (isActive && isOFC) {
    return getImage('table_switch_active_ofc')
  } else if (isActive && !isOFC) {
    return getImage('table_switch_active')
  } else if (!isActive && isOFC) {
    return getImage('table_switch_normal_ofc')
  } else if (!isActive && !isOFC) {
    return getImage('table_switch_normal')
  }
}

export const TableTabs = observer(
  forwardRef((props: TableTabsProps, ref: Ref<TableTabsRef>) => {
    const { handleOpenTable, onJoinSimilarPress } = props

    const onTabPress = useRef((index) => {
      if (handleOpenTable && index < store.PokerTables.openTables.length) {
        handleOpenTable(store.PokerTables.openTables[index])
      }
    }).current

    const store = useStores()

    const [cards, setCards] = useState([])
    const [pots, setPots] = useState([])
    const [turnTimers, setTurnTimers] = useState<string[]>([])

    const toggleTabTimer = useCallback(
      (index: number, showTimer: boolean) => {
        if (!showTimer) {
          if (turnTimers[index] !== '') {
            turnTimers[index] = ''
            setTurnTimers([...turnTimers])
          }
        }
      },
      [turnTimers],
    )

    const setTabTimer = useCallback(
      (index: number, time: number | string) => {
        turnTimers[index] = String(time)
        setTurnTimers([...turnTimers])
      },
      [turnTimers],
    )

    const hideTabCards = useCallback(
      (index: number) => {
        if (cards[index]) {
          cards[index] = []
          setCards([...cards])
        }
      },
      [cards],
    )

    const showTabCards = useCallback(
      (index: number, newCards: string[]) => {
        cards[index] = newCards
        setCards([...cards])
      },
      [cards],
    )

    const updateTotalPotAmount = useCallback(
      (index: number, amount: string, hidePot: boolean) => {
        const isHide = hidePot || amount === '0' || amount === '0BB' || amount === ''
        const newAmount = isHide ? '' : amount
        if (pots[index] !== newAmount) {
          pots[index] = newAmount
          setPots([...pots])
        }
      },
      [pots],
    )

    useImperativeHandle(ref, () => ({
      toggleTabTimer,
      setTabTimer,
      showTabCards,
      hideTabCards,
      updateTotalPotAmount,
    }))

    return (
      <View style={styles.TableTabs}>
        {store.PokerTables.openTables?.map((table, index: number) => {
          const isActive = String(table.id) === String(store.PokerTables.activeTable?.id)
          return (
            <CustomTouchableOpacity onPress={() => onTabPress?.(index)} key={table.id}>
              <CustomImageBackground
                style={styles.PokerTableTabsButtonImage}
                source={getTableTabImage(isActive, table?.isOFC)}
                resizeMode={'contain'}
              >
                {table.lobbyId === LOBBY_ID.OPEN_FACE ? null : (
                  <>
                    {!cards[index]?.length ? (
                      <CustomFastText style={styles.PokerTableTabsButtonTitle}>
                        {GameVariantsShort[table?.gameId || 1]?.toUpperCase() || ''}
                      </CustomFastText>
                    ) : (
                      <View style={styles.TabCardsContainer} pointerEvents={'none'}>
                        {cards[index].map((item, cardIndex) => (
                          <IconCard
                            key={item + cardIndex}
                            cardType={item as CardType}
                            deckType={'tabIcons'}
                            style={
                              table.gameId === GAME_ID.HOLD_EM
                                ? styles.TabCard
                                : table.gameId === GAME_ID.PLO_6
                                  ? styles.TabCardPLO6
                                  : styles.TabCardPLO
                            }
                          />
                        ))}
                      </View>
                    )}
                  </>
                )}

                {turnTimers[index] ? (
                  <View style={[styles.UserTurnNotification, turnTimers[index].length > 2 && styles.UserFantasyTurnNotification]}>
                    <CustomFastText style={styles.Exclamation}>{turnTimers[index]}</CustomFastText>
                  </View>
                ) : null}
                {pots[index] ? (
                  <View style={styles.ChipContainer}>
                    <CustomImage source={images.image_chip_default} style={styles.Chip} />
                    <CustomFastText style={styles.ChipAmount}>
                      {convertAmountToNonBB(pots[index]).amount}
                      {convertAmountToNonBB(pots[index]).isBB ? (
                        <CustomFastText style={[styles.ChipAmount, styles.ChipAmountBB]}>BB</CustomFastText>
                      ) : null}
                    </CustomFastText>
                  </View>
                ) : null}
              </CustomImageBackground>
            </CustomTouchableOpacity>
          )
        })}
        {store.PokerTables.openTables?.length <= 2 ? (
          <CustomTouchableOpacity onPress={onJoinSimilarPress}>
            <CustomImageBackground
              style={styles.PokerTableTabsButtonImage}
              source={getTableTabImage(false, false)}
              resizeMode={'contain'}
            >
              {store.PokerTables.isJoinSimilarInProgress ? (
                <ActivityIndicator size={'small'} />
              ) : (
                <>
                  <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
                  <CustomFastText style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</CustomFastText>
                </>
              )}
            </CustomImageBackground>
          </CustomTouchableOpacity>
        ) : null}
      </View>
    )
  }),
)
