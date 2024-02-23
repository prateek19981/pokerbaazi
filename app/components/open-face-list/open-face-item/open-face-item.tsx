import React, { memo, useCallback } from 'react'
import { View } from 'react-native'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomShadowedView,
  CustomTouchable,
  CustomTouchableOpacity,
} from '../../custom-native-components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { OpenFaceItemProps } from './open-face-item.props'
import { makeStyles } from './open-face-item.styles'
import { useTheme } from '@theme'
import { FadeInLeft } from 'react-native-reanimated'
import { useStores } from '@models'
import { getOFCGameTypeImage } from '@constants'

const getPointsText = (item: OpenFaceItemType) => {
  return item
    ? `${convertNumberToCommasKLC(item.pointValue || 1, true, false, false, false)}`
    : `-`
}

interface IOFCGameTypeImageProps {
  fantasyGroupId: number
  points: string
}

const OFCGameTypeImage = memo((props: IOFCGameTypeImageProps) => {
  const { fantasyGroupId, points } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomImageBackground source={getOFCGameTypeImage(fantasyGroupId)} style={styles.OFCTypeImage} resizeMode={'cover'} >
      <View style={[styles.ContentItemContainer, styles.ContentItemContainerPoints]}>
        <View style={[styles.ContentValueContainer, styles.ContentValueContainerPoints]}>
          <CustomImage style={styles.ContentIconPoints} source={images.image_games_chip} />
          <CustomFastText style={[styles.ContentValue, styles.ContentValuePoints]}>{points}</CustomFastText>
        </View>
      </View>
    </CustomImageBackground>
  )
})

const OFCActiveTableBadge = memo(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={styles.PlayingIconWrapper}>
      <CustomImage style={styles.PlayingIcon} source={images.image_open_table_white} />
    </View>
  )
})

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const OpenFaceComponent: React.FunctionComponent<OpenFaceItemProps> = (props) => {

  const {
    item,
    onPress,
    activeTableCount = 0,
    containerStyle,
    isRecentlyPlayed
  } = props

  const {
    gameId = 0,
    ofcId,
    maxPlayers = 3,
    playersCount = 0,
    minBuyIn = 0,
    tournamentName,
    fantasyGroupId = 0,
  } = item

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showDebugInfo } = store.DebuggerStore

  const onItemPress = useCallback(() => {
    onPress(item)
  }, [item])

  const dataItems = [
    {
      key: 'playing',
      iconType: 'image',
      ImageSource: images.image_games_tournament_players,
      value: `${playersCount || 0}/${maxPlayers || '-'}`,
      label: 'Playing',
    },
    {
      key: 'min-buy-in',
      iconType: 'image',
      ImageSource: images.image_games_tournament_entry,
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Buy-in',
    },
  ]

  const testID = `games-lobby-ofc-item-${gameId}-${getPointsText(item)}`

  return (
    <CustomShadowedView style={isRecentlyPlayed && Device.isAndroid && styles.ShadowContainer }>
      <Container
        testID={testID}
        onPress={onItemPress}
        entering={FadeInLeft}
        style={[styles.Container, containerStyle]}
      >
        {!Device.isRelease && showDebugInfo ? (
          <CustomFastText style={styles.TestLabel}>{tournamentName} | {ofcId}</CustomFastText>
        ) : null}

        <View style={styles.DetailsContainer}>
          <OFCGameTypeImage points={getPointsText(item)} fantasyGroupId={fantasyGroupId} />
          <View style={styles.ContentItemContainer}>
            <View style={styles.ContentValueContainer}>
              <CustomImage style={styles.ContentIcon} source={dataItems[0].ImageSource} />
              <CustomFastText testID={`${testID}-${dataItems[0].label}-${dataItems[0].value}`} style={styles.ContentValue}>
                {dataItems[0].value}
              </CustomFastText>
            </View>
            <CustomFastText style={styles.ContentLabel}>{dataItems[0].label}</CustomFastText>
          </View>
          <View style={styles.ContentItemContainer}>
            <View style={styles.ContentValueContainer}>
              <CustomImage style={styles.ContentIcon} source={dataItems[1].ImageSource} />
              <CustomFastText testID={`${testID}-${dataItems[1].label}-${dataItems[1].value}`} style={styles.ContentValue}>
                {dataItems[1].value}
              </CustomFastText>
            </View>
            <CustomFastText style={styles.ContentLabel}>{dataItems[1].label}</CustomFastText>
          </View>
        </View>
        {(activeTableCount && activeTableCount) > 0 ? <OFCActiveTableBadge /> : null}
      </Container>
    </CustomShadowedView>
  )
}

export const OpenFaceItem = memo(OpenFaceComponent)
