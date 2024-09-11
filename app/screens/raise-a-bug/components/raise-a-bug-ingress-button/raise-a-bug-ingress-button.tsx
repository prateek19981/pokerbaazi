import React, { useCallback } from 'react'
import { CustomView, CustomPressable, CustomImage, CustomFastText } from '@components'
import { Device, TRACK_EVENTS, images, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { RAISE_A_BUG_NAVIGATION_FROM, RAI_PLOTLINE_TEST_ID } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { styles } from './raise-a-bug-ingress-button.styles'
import { useStores } from '@models'
import { PokerGameUtils } from '../../../../screens/poker-tables/poker-table-main/utils'

export interface RaiseABugIngressButtonProps {
  variant: RAISE_A_BUG_NAVIGATION_FROM
  handInfo: {
    handId: string | number
    pointValue?: string|number
    stakeBB?: string | number
    tableId: string | number
    gameInfo: {
      isCashGame: boolean
      isPrivateTable: boolean
      isSng: boolean
      isFreeRollTourney: boolean
      isTournament: boolean
      isOfc: boolean
      isAllInFold: boolean
      isPracticeGame: boolean
      isZoomGame: boolean
    }
    gameType?: string
    miniGamesTypeId?: string
    tournamentId?: string
    handReplayerLink?: string
  }
  playerDetails: Array<{
    username: string
    avatarId?: string
  }>

}

export const RaiseABugIngressButton = (props: RaiseABugIngressButtonProps) => {
  const store = useStores()
  const navigation = useNavigation()
  const { variant, handInfo, playerDetails = [] } = props
  const raiseABugConfig = store.AppStaticConfigStore?.raiseABugConfig
  const buttonTestId = variant === RAISE_A_BUG_NAVIGATION_FROM.TABLE ? RAI_PLOTLINE_TEST_ID.TABLE : RAI_PLOTLINE_TEST_ID.DRAWER_HISTORY
  // stakes in indian format sometimes.
  const stringifiedStake = String(handInfo?.stakeBB)
  const numberStakeBB = parseInt(stringifiedStake?.replaceAll(',', '')) || 0

  const isGameTypeVisibleFromConfig = (): boolean => {

    const { isCashGame, isPrivateTable, isSng, isFreeRollTourney, isTournament, isOfc, isAllInFold, isPracticeGame, isZoomGame } = handInfo?.gameInfo || {}
    const {
      cashGames: cashGamesConfig,
      tournament: tournamentConfig,
      sng: sngConfig,
      freerolls: freerollsConfig,
      privateTables: privateTablesConfig,
      ofc: ofcConfig,
      aof: aofConfig,
      zoom: zoomConfig,
      practice: practiceConfig
    } = raiseABugConfig

    switch (true) {
      case isPrivateTable: return privateTablesConfig?.enabled
      case isSng :return sngConfig?.enabled
      case isAllInFold: return aofConfig?.enabled
      case isPracticeGame: return practiceConfig.enabled
      case isZoomGame: return zoomConfig.enabled
      case isOfc :return ofcConfig?.enabled
      case isFreeRollTourney :return freerollsConfig?.enabled
      case isTournament :return tournamentConfig?.enabled
      case isCashGame: return cashGamesConfig?.enabled && cashGamesConfig.bigBlinds.includes(numberStakeBB)

      default: return false
    }
  }

  const gameType = handInfo?.gameInfo?.isOfc ? 'OFP' : PokerGameUtils.getGameNameFromGameState(handInfo.gameInfo)

  handInfo.stakeBB = numberStakeBB || ''
  handInfo.gameType = gameType

  const isRABVisbile = isGameTypeVisibleFromConfig() && playerDetails?.find((item) => item.username === store.AuthStore?.userNickname)

  const onPress = useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.REPORT_ISSUE_CLICKED, store.AuthStore, {
      screen_name: store.NavigationState.currentRouteName,
      ingress_point: variant
    })
    navigation.navigate('RaiseABug', { from: variant, handInfo, playerDetails })
  }, [variant, handInfo, playerDetails])

  if (!isRABVisbile || Device.isFree) {
    return null
  }

  return (
    <CustomPressable
      onPress={onPress}
      style={[styles.IngressContainer, variant === RAISE_A_BUG_NAVIGATION_FROM.TABLE && styles.TableIngress]}
    >
      <CustomView testID={buttonTestId} style = {styles.PlotlineTest} />
      <CustomView style={styles.Icon}>
        <CustomImage height={14} width={14} source={images.image_report_issue} />
      </CustomView>
      <CustomFastText style={styles.Title}>{translate('raiseABug.title')}</CustomFastText>
      <CustomView style={styles.BetaBadge}>
        <CustomFastText style={styles.BetaText}>{'Beta'}</CustomFastText>
      </CustomView>
    </CustomPressable>
  )
}
