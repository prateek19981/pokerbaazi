import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomImage, CustomImageBackground, CustomImageSource, CustomLottieView, CustomTouchableOpacity, Icon, IconCard } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { GAME_ID, GameVariantsShort, LOBBY_ID } from '@constants'
import { PokerTableType, useStores } from '@models'
import { CardType, getImage, Lotties } from '@assets'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'

import { styles } from './table-tabs.styles'
import { FestivalIcon } from '../../../poker-table-view/components/festival-icon'

export enum SPLASH_TAB_TYPE {
  NONE = 0,
  DROPPING = 1,
  DROPPED = 2,
}

const IS_SPLASH: SPLASH_TAB_TYPE[] = [SPLASH_TAB_TYPE.DROPPING, SPLASH_TAB_TYPE.DROPPED]

export interface TableTabsRef {
  setTabTimer: (index: number, time: string | number) => void
  hideTabTimer: (index: number) => void
  showTabCards: (index: number, cards: string[]) => void
  hideTabCards: (index: number) => void
  updateSplashTab: (index: number, splashType: SPLASH_TAB_TYPE) => void
  updateTotalPotAmount: (index: number, totalPotAmount: string, hidePot?: boolean) => void
}

export interface TableTabsProps {
  ref: ForwardedRef<TableTabsRef>
  handleOpenTable: (index: number) => void
  onJoinSimilarPress: () => void
}

const convertAmountToNonBB = (amount: string): { amount: string; isBB: boolean } => ({
  amount: String(amount).replace('BB', ''),
  isBB: String(amount).includes('BB')
})

const getTableTabImage = (isActive: boolean, isOFC: boolean, isSplash: boolean): CustomImageSource => {
  if (isOFC) {
    return isActive ? getImage('table_switch_active_ofc') : getImage('table_switch_normal_ofc')
  } else if (isSplash) {
    return isActive ? getImage('table_switch_active_splash') : getImage('table_switch_normal_splash')
  } else {
    return isActive ? getImage('table_switch_active') : getImage('table_switch_normal')
  }
}

export const TableTabs = observer(forwardRef((props: TableTabsProps, ref: Ref<TableTabsRef>) => {
  const { handleOpenTable, onJoinSimilarPress } = props
  const store = useStores()

  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig || {}
  const displayFestivities = areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(store.PokerTables.activeTable?.lobbyId as number)

  const onTabPress = useRef((index: number) => {
    if (handleOpenTable && index < store.PokerTables.openTables.length) {
      handleOpenTable(store.PokerTables.openTables[index])
    }
  }).current

  const [cards, setCards] = useState<string[][]>([])
  const [pots, setPots] = useState<string[]>([])
  const [turnTimers, setTurnTimers] = useState<string[]>([])
  const [splashTabs, setSplashTabs] = useState<number[]>([])

  const hideTabTimer = useCallback((index: number) => {
    if (turnTimers[index] !== '') {
      turnTimers[index] = ''
      setTurnTimers([...turnTimers])
    }
  }, [turnTimers])

  const setTabTimer = useCallback(
    (index: number, time: number | string) => {
      turnTimers[index] = String(time)
      setTurnTimers([...turnTimers])
    },
    [turnTimers]
  )

  const hideTabCards = useCallback((index: number) => {
    if (cards[index]) {
      cards[index] = []
      setCards([...cards])
    }
  }, [cards])

  const showTabCards = useCallback(
    (index: number, newCards: string[]) => {
      cards[index] = newCards
      setCards([...cards])
    },
    [cards]
  )

  const updateTotalPotAmount = useCallback((index: number, amount: string, hidePot?: boolean) => {
    const isHide = hidePot || amount === '0' || amount === '0BB' || amount === ''
    const newAmount = isHide ? '' : amount
    if (pots[index] !== newAmount) {
      pots[index] = newAmount
      setPots([...pots])
    }
  }, [pots])

  const updateSplashTab = useCallback((index: number, splashType: SPLASH_TAB_TYPE) => {
    if (splashTabs[index] !== splashType) {
      splashTabs[index] = splashType
      setSplashTabs([...splashTabs])
    }
  }, [splashTabs])

  useImperativeHandle(ref, () => ({
    hideTabTimer,
    setTabTimer,
    showTabCards,
    hideTabCards,
    updateTotalPotAmount,
    updateSplashTab
  }))

  return (
    <View style={styles.TableTabs}>
      {store.PokerTables.openTables?.map((table: PokerTableType | PokerTableViewOFC, index: number) => {
        const isActive = String(table.id) === String(store.PokerTables.activeTable?.id)
        const isSplash = IS_SPLASH.includes(splashTabs[index])
        const tabImageSource = getTableTabImage(isActive, table?.isOFC, isSplash)
        const potData = pots[index]
        return (
          <CustomTouchableOpacity onPress={() => onTabPress?.(index)} key={table.id}>
            <CustomImageBackground
              style={styles.PokerTableTabsButtonImage}
              source={tabImageSource}
              contentFit={'contain'}
            >
              {displayFestivities && <FestivalIcon isTab={true} />}
              {table.lobbyId === LOBBY_ID.OPEN_FACE
                ? null
                : (
                  <>
                    {!cards[index]?.length ?
                      isSplash
                        ? <CustomLottieView style={styles.TeaseLottie} source={isSplashV2Enabled ? Lotties.SplashPotTeaseV2 : Lotties.SplashPotTease} autoPlay={true} loop={false} resizeMode={'contain'} />
                        : (
                          <CustomFastText style={styles.PokerTableTabsButtonTitle}>
                            {GameVariantsShort[table?.gameId || 1]?.toUpperCase() || ''}
                          </CustomFastText>
                        )
                      : (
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

              {turnTimers[index]
                ? (
                  <View style={[styles.UserTurnNotification, turnTimers[index].length > 2 && styles.UserFantasyTurnNotification]}>
                    <CustomFastText style={styles.Exclamation}>{turnTimers[index]}</CustomFastText>
                  </View>
                )
                : null}
              {potData
                ? (
                  <View style={styles.ChipContainer}>
                    <CustomImage source={images.image_chip_default} style={styles.Chip} />
                    <CustomFastText style={styles.ChipAmount}>
                      {convertAmountToNonBB(potData).amount}
                      {convertAmountToNonBB(potData).isBB
                        ? (
                          <CustomFastText style={[styles.ChipAmount, styles.ChipAmountBB]}>BB</CustomFastText>
                        )
                        : null}
                    </CustomFastText>
                  </View>
                )
                : null}
            </CustomImageBackground>
          </CustomTouchableOpacity>
        )
      })}
      {store.PokerTables.openTables?.length <= 2
        ? (
          <CustomTouchableOpacity onPress={onJoinSimilarPress}>
            <CustomImageBackground
              style={styles.PokerTableTabsButtonImage}
              source={getTableTabImage(false, false, false)}
              contentFit={'contain'}
            >
              {displayFestivities && <FestivalIcon isTab={true} />}
              {store.PokerTables.isJoinSimilarInProgress
                ? (
                  <ActivityIndicator size={'small'} />
                )
                : (
                  <>
                    <Icon style={styles.PokerTableTabsButtonJoinIcon} name={'addition'} color={colors.palette.whiteFF} />
                    <CustomFastText style={styles.PokerTableTabsButtonJoinTitle}>Join Similar</CustomFastText>
                  </>
                )}
            </CustomImageBackground>
          </CustomTouchableOpacity>
        )
        : null}
    </View>
  )
}))
