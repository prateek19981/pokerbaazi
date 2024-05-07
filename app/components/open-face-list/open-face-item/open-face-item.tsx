import React, { memo, useCallback } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchable, CustomTouchableOpacity } from '../../custom-native-components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { OpenFaceItemProps } from './open-face-item.props'
import { makeStyles } from './open-face-item.styles'
import { useTheme } from '@theme'
import { FadeInLeft } from 'react-native-reanimated'
import { OpenFaceGameTypeImage } from '../open-face-game-type-image/open-face-game-type-image'
import { getPointsText } from '@constants'

export const OFCActiveTableBadge = memo(() => {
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
    fantasyGroupId,
    minBuyIn,
    playersCount,
    pointValue,
  } = item

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onItemPress = useCallback(() => {
    onPress(item)
  }, [item])

  const dataItems = [
    {
      key: 'playing',
      iconType: 'image',
      ImageSource: images.image_games_tournament_players,
      value: `${playersCount}`,
      label: 'Playing',
    },
    {
      key: 'min-buy-in',
      iconType: 'image',
      ImageSource: images.image_games_tournament_entry,
      value: convertNumberToCommasKLC(minBuyIn, true, false, false),
      label: 'Min Buy-in',
    },
  ]

  const testID = `games-lobby-ofc-group-item-${pointValue}-${fantasyGroupId}`

  return (
    <CustomShadowedView style={isRecentlyPlayed && Device.isAndroid && styles.ShadowContainer }>
      <Container
        testID={testID}
        onPress={onItemPress}
        entering={FadeInLeft}
        style={[styles.Container, containerStyle]}
      >
        <View style={styles.DetailsContainer}>
          <OpenFaceGameTypeImage points={getPointsText(item.pointValue)} fantasyGroupId={fantasyGroupId} />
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
