import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData } from '@baazi-games/connector-services'
import {
  CustomFastText,
  CustomTouchableOpacity,
  IconHeader,
  onPressInfo,
  ScreenHeaderScrollable
} from '@components'
import { TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT } from '@constants'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import React, { FC, JSX, memo } from 'react'
import { StyleSheet, TextStyle, View, ViewStyle } from 'react-native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../models/home-tourney-v2'

const styles = StyleSheet.create({
  ScrollableHeaderBackground: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  ScreenHeaderContainer: {
    backgroundColor: colors.palette.transparent,
    position: 'absolute',
    top: 0,
    left: 0
  } as ViewStyle,

  CenterComponent: {
    width: Device.screenWidth - 60 * 2,
    marginHorizontal: 60,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderTitleText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  HeaderTitleTextSmall: {
    fontSize: 12
  } as TextStyle,

  // Tooltip

  TourneyDescriptionContainer: {
    width: '100%'
  } as ViewStyle,

  TourneyNameText: {
    flex: 1,
    color: colors.palette.black00,
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  TourneyDescriptionText: {
    marginTop: 8,
    color: colors.palette.grey4D5,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  IconQuestion: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24
  }
})

interface HeaderCenterComponentProps {
  tourneyName?: string
  tourneyShortName?: string
  scrollY: SharedValue<number>
}

const HeaderCenterComponent: FC<HeaderCenterComponentProps> = memo((props) => {
  const { tourneyName = '', tourneyShortName = '', scrollY } = props

  const titleContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT * 0.75, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT], [0, 0, 1], Extrapolation.CLAMP)
  }), [])

  if (!tourneyName && !tourneyShortName) {
    return null
  }

  return (
    <Reanimated.View style={[styles.CenterComponent, titleContainerStyle]}>
      <CustomFastText numberOfLines={1} style={[styles.HeaderTitleText, tourneyName?.length > 34 && styles.HeaderTitleTextSmall]}>
        {tourneyShortName || tourneyName}
      </CustomFastText>
    </Reanimated.View>
  )
})

interface HeaderRightComponentProps {
  tourneyName?: string
  tourneyShortName?: string
  tourneyDescription?: string
  isMultiDay?: boolean
  isFinalDay?: boolean
}

const HeaderRightComponent: React.FunctionComponent<HeaderRightComponentProps> = (props) => {
  const { tourneyName = '', tourneyShortName = '', tourneyDescription = '', isMultiDay = false } = props

  const DescriptionModal = (): JSX.Element | null => (
    <View style={styles.TourneyDescriptionContainer}>
      <CustomFastText style={styles.TourneyNameText}>{tourneyShortName || tourneyName}</CustomFastText>
      <CustomFastText style={styles.TourneyDescriptionText}>{tourneyDescription}</CustomFastText>
    </View>
  )

  const showDescription = (): void => {
    onPressInfo(DescriptionModal, false, isMultiDay ? 'Features' : 'Tournament Information')
  }

  if (!tourneyDescription) {
    return null
  }

  return (
    <CustomTouchableOpacity onPress={showDescription}>
      <IconHeader icon="header-question" color={colors.palette.white} size={24} style={styles.IconQuestion} />
    </CustomTouchableOpacity>
  )
}

interface ITabBarScreenHeader {
  tourney: TourneyType
  tourneyDetails: TTourneyDetailsV2Type
  scrollY: SharedValue<number>
  headerLeftComponent: JSX.Element
}

export const TabBarScreenHeader: FC<ITabBarScreenHeader> = (props) => {
  const { tourney, tourneyDetails, scrollY, headerLeftComponent } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const { tourneyDesc = '', isMultiDay = false, isFinalDay = false } = dynamicLobbyData

  return (
    <ScreenHeaderScrollable
      dividerOffset={0}
      scrollY={scrollY}
      fadeTitleOnScroll={true}
      scrollableHeaderBackgroundStyle={styles.ScrollableHeaderBackground}
      centerComponent={<HeaderCenterComponent scrollY={scrollY} tourneyName={tourney?.tourneyName} tourneyShortName={tourney?.tourneyShortName} />}
      leftComponent={headerLeftComponent}
      rightComponent={
        <HeaderRightComponent
          tourneyDescription={tourneyDesc}
          tourneyName={tourney?.tourneyName}
          tourneyShortName={tourney?.tourneyShortName}
          isFinalDay={isFinalDay}
          isMultiDay={isMultiDay}
        />
      }
      containerStyle={styles.ScreenHeaderContainer}
    />
  )
}
