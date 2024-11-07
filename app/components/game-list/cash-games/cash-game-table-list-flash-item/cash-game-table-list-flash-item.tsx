import React, { memo } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { colors, useTheme } from '@theme'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity } from '../../../custom-native-components'

import { GameTableListFLashItemProps } from './cash-game-table-list-flash-item.props'
import { makeStyles } from './cash-game-table-list-flash-item.styles'
import { useStores } from '@models'
import { COIN_TYPE } from '@constants'
import { CustomLinearGradient } from '../../../custom-linear-gradient'
import { getImage } from '@assets'

const DebugTag = ({ styles, roomName, configId, coinType }) => (
  <CustomFastText style={styles.TestLabel}>
    {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
  </CustomFastText>
)

const FlashFooter = ({ styles, linearGradientColors }) => (
  <CustomLinearGradient
    style={styles.CardBottomContainer}
    colors={linearGradientColors}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
  >
    <CustomFastText style={styles.FlashFooterText}>🚀 Fold & Switch to a new table instantly</CustomFastText>
  </CustomLinearGradient>
)

const RITBadge = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.RITBadge}>
      <CustomImage source={getImage('rit')} contentFit={'contain'} />
    </View>
  )
}

const RITBadgeOld = (props: any) => {
  const { styles } = props
  return (
    <View style={[styles.RITBadge, styles.RITBadgeOld]}>
      <CustomImage source={getImage('rit_icon')} />
    </View>
  )
}

const darkFlashFooterColors = [colors.palette.green03, colors.palette.green195, colors.palette.green03]
const lightFlashFooterColors = [colors.palette.greenDF, colors.palette.greenEC, colors.palette.greenDF]

const CashGameTableListFlashItemComponent: React.FunctionComponent<GameTableListFLashItemProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore
  const isInteractiveRit = store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled

  const { onPress, item } = props

  const {
    roomName,
    configId,
    coinType,
    minBuyIn,
    playersCount,
    isRit
  } = item

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity onPress={onPress} style={[styles.CardContainerWrapper, !isInteractiveRit && styles.CardContainerWrapperOld]}>
        <View style={styles.CardContainer}>
          {!Device.isRelease && showDebugInfo ? <DebugTag styles={styles} roomName={roomName} configId={configId} coinType={coinType} /> : null}
          <CustomImage contentFit={'contain'} style={styles.SwitchBackgroundImg} source={images.image_zoom_list} />
          {isRit ? isInteractiveRit ? <RITBadge styles={styles} /> : <RITBadgeOld styles={styles} /> : null}
          <View style={styles.SwitchImageContainer}>
            <CustomImage style={styles.SwitchImage} source={images.image_switch_logo_yellow} />
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <CustomImage source={images.image_games_tournament_entry} style={styles.ContentIconSvgRow}/>
              <CustomFastText style={styles.TableDetails}>{minBuyIn && convertNumberToCommasKLC(minBuyIn, true, false, true)}</CustomFastText>
            </View>
            <CustomFastText style={styles.TableDetailsValues}>Min Buy-in</CustomFastText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <CustomFastText style={styles.TableDetails}>
              {playersCount}
            </CustomFastText>
            <CustomFastText style={styles.TableDetailsValues}>Players</CustomFastText>
          </View>
          <View style={styles.BottomTableDetailsContainer} />
        </View>
        <FlashFooter styles={styles} linearGradientColors={isDark ? darkFlashFooterColors : lightFlashFooterColors} />
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

export const CashGameTableListFlashItem = memo(CashGameTableListFlashItemComponent)
