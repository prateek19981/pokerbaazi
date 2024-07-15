import React, { memo, useCallback } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { FadeInLeft } from 'react-native-reanimated'

import { CustomFastText, CustomImage, CustomReanimatedShadowedView, CustomTouchable, CustomTouchableOpacity } from '../../custom-native-components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, getPointsText } from '@constants'
import { useTheme } from '@theme'

import { OpenFaceGameTypeImage } from '../open-face-game-type-image/open-face-game-type-image'

import { OpenFaceItemProps } from './open-face-item.props'
import { makeStyles } from './open-face-item.styles'

interface IOFCActiveTableBadge {
  containerStyle?: StyleProp<ViewStyle>
}
export const OFCActiveTableBadge = memo((props: IOFCActiveTableBadge) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { containerStyle } = props
  return (
    <View style={[styles.PlayingIconWrapper, containerStyle]}>
      <CustomImage style={styles.PlayingIcon} source={images.image_open_table_white} />
    </View>
  )
})

interface IVipBadgeProps {
  imageUrl: string
  imageWidth: number
  imageHeight: number
}

const VipBadge = memo((props: IVipBadgeProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { imageUrl, imageWidth = 0, imageHeight = 0 } = props
  return (
    <View style={styles.VipTagView}>
      <CustomImage contentFit={'contain'} style={{ width: imageWidth, height: imageHeight }} source={{ uri: imageUrl }} />
    </View>
  )
})

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const OpenFaceComponent = (props:OpenFaceItemProps) => {

  const { item, onPress, activeTableCount = 0, containerStyle, isRecentlyPlayed } = props
  const {
    fantasyGroupId,
    minBuyIn,
    playersCount,
    pointValue,
    imageUrl = '',
    imageWidth = 0,
    imageHeight = 0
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
    <Container testID={testID} onPress={onItemPress}>
      <CustomReanimatedShadowedView
        style={[
          isRecentlyPlayed && Device.isAndroid && styles.ShadowContainer,
          styles.Container,
          imageUrl ? styles.ContainerVIP : null,
          containerStyle
        ]}
        entering={FadeInLeft}
      >
        <View style={styles.DetailsContainer}>
          <OpenFaceGameTypeImage points={getPointsText(item.pointValue)} fantasyGroupId={fantasyGroupId} scaleDown={isRecentlyPlayed || item.coinType === COIN_TYPE.PRACTICE} />
          <View style={styles.ContentItemContainer}>
            <View style={styles.ContentValueContainer}>
              <CustomImage style={styles.ContentIcon} source={dataItems[0].ImageSource} />
              <CustomFastText testID={`${testID}-${dataItems[0].label}-${dataItems[0].value}`} style={styles.ContentValue}>
                {dataItems[0].value}
              </CustomFastText>
              {activeTableCount ? <OFCActiveTableBadge /> : null}
            </View>
            <CustomFastText style={styles.ContentLabel}>{dataItems[0].label}</CustomFastText>
          </View>
          <View style={styles.ContentItemContainer}>
            <View style={styles.ContentValueContainer}>
              {item.coinType === COIN_TYPE.PRACTICE
                ? <View style={styles.FreeContainer}>
                    <CustomFastText style={styles.FreeText}>FREE</CustomFastText>
                  </View>
                : <>
                    <CustomImage style={styles.ContentIcon} source={dataItems[1].ImageSource} />
                    <CustomFastText testID={`${testID}-${dataItems[1].label}-${dataItems[1].value}`} style={styles.ContentValue}>
                      {dataItems[1].value}
                    </CustomFastText>
                  </>
              }
            </View>
            <CustomFastText style={styles.ContentLabel}>{dataItems[1].label}</CustomFastText>
          </View>
        </View>
        {imageUrl ? <VipBadge imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null}
      </CustomReanimatedShadowedView>
    </Container>
  )
}

export const OpenFaceItem = memo(OpenFaceComponent)
