import * as React from 'react'
import { View } from 'react-native'
import { makeStyles } from './index.styles'

import SmallCupIcon from '../../assets/small-cup-icon.svg'
import SunIcon from '../../assets/sun.svg'
import { colors, useTheme } from '@theme'
import { CardView, CustomGradient, CustomImage, CustomText, Icon } from '@components'
import Animated, { SlideInLeft, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { images } from '@utils'
import { useNavigation } from '@react-navigation/native'
import LinearGradient from 'react-native-linear-gradient'

type PropsItemsType = {
  name: string
  label: string
  image: Function
}

interface ItemPropsType {
  //   onPress: (type: string) => void
}

const gameTypeBadge = {
  texas: {
    backgroundColor: colors.palette.blue04,
  },
  plo: {
    backgroundColor: colors.palette.redA80,
  },
}

enum GAME_VARIANT {
  texas = `HOLD'EM`,
  plo = 'PLO 4/5/6',
}

enum BUTTON_TEXT {
  ACTIVE = 'Active Now',
  FINISHED = 'Finished',
  STARTING_SOON = 'Starting soon',
}

const ShadowMask = () => {
  return (
    <LinearGradient
      colors={['#2E3546', '#2E3546', colors.palette.transparent]}
      start={{ x: -0.3, y: 0.5 }}
      end={{ x: 1, y: 0.5 }}
      style={{
        height: 60,
        width: '120%',
        position: 'absolute',
        borderBottomColor: colors.palette.black18,
        borderRightWidth: 40,
        borderBottomWidth: 140,
        borderRightColor: colors.palette.transparent,
        opacity: 0.6,
      }}
    />
  )
}

export const MyLeaderboardListItem = React.memo(
  ({ item, listType, promotionType, selectedPromotionIndex }: any) => {
    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)

    const position = useSharedValue(150)

    const navigation = useNavigation()

    // const {
    //   buttonStyle = {},
    //   textStyle = {},
    //   text,
    //   arrowStyle = {},
    //   isIntervalActive = false,
    //   finished = false,
    //   isAfterStartTime,
    //   countDownTime,
    // } = getLeaderboardDetails(item, isDark)

    const gameTypeStrip = {
      texas: {
        backgroundColor: isDark ? colors.palette.blueFF40 : colors.palette.blueF4,
      },
      plo: {
        backgroundColor: isDark ? colors.palette.red52 : colors.palette.redFFF,
      },
    }

    const stats = [
      {
        title: 'My Winnings',
        icon: 'image_cash',
        value: convertNumberToCommasKLC(item?.userData?.winnings || 0, false, true),
      },
      promotionType === 'lic'
        ? {
            title: 'My Score',
            icon: 'image_coin_stack_icon',
            value: item?.userData?.score || 'N/R',
          }
        : {
            title: 'My Coins',
            icon: 'image_coin_stack_icon',
            value: convertNumberToCommasKLC(item?.userData?.coins || 0, false, true),
          },
      {
        title: 'My Rank',
        icon: 'image_rank_icon',
        value: item?.userData?.rank || 'N/R',
      },
    ]

    // const onPress = () => {
    //   navigation.navigate('LeaderboardInfo', {
    //     gameType: listType,
    //     promotionType,
    //     selectedPromotionIndex,
    //     groupId: item.id,
    //     startingIn: text,
    //     isIntervalActive,
    //     leaderBoardFinished: finished,
    //     isAfterStartTime,
    //   })
    // }

    const animatedRight = useAnimatedStyle(() => {
      return {
        right: position.value,
        position: 'absolute',
        height: 140,
        width: position.value === 150 ? '0%' : '50%',
        backgroundColor: 'green',
        borderRadius: 10,
      }
    })

    return (
      <CardView
        style={styles.CardContainer}
        isTouchable={true}
        // onPress={onPress}
      >
        <Animated.View style={animatedRight}>
          <CustomGradient colors={['#000000', '#CE3E10', '#CE3E10']} 
          useAngle={true} angle={90} style={[styles.rankContainer]}>
            <View style={[styles.StopWatchContainer]}>
              <Icon name='stopwatch' color={colors.palette.white} size={15} />
              <CustomText style={styles.CountDown}>Ends in 9m</CustomText>
            </View>
            <View style={styles.durationInfo}>
              <SunIcon />
              <CustomText style={styles.durationText}>{'11AM-1PM'}</CustomText>
            </View>
            <CustomText style={styles.StatDescriptionText}>{stats[2].title}</CustomText>
            <View style={styles.StatDataWrapper}>
              <CustomImage style={styles.StatIcon} source={images[stats[2].icon]} />
              <CustomText style={styles.StatText}>{convertNumberToCommasKLC(stats[2].value, false, true)}</CustomText>
            </View>
          </CustomGradient>

          <View style={[styles.ActiveTextContainer]}>
            <CustomText style={[styles.ActiveText]}>{'Active now'}</CustomText>
            <View style={styles.ArrowWrapper}>
              <View style={[styles.Arrow]} />
            </View>
          </View>
        </Animated.View>
        <Animated.View
          entering={SlideInLeft.duration(1000).withCallback(() => {
            'worklet'
            position.value = withTiming(0, { duration: 300 })
          })}
          style={styles.innerContainer1}
        >
          {/* <ShadowMask /> */}
          <View style={styles.titleContainer}>
            <CustomText style={styles.CardNameText} ellipsizeMode={'tail'} numberOfLines={1}>
              {'Texas (Low)'}
            </CustomText>
          </View>

          <View style={styles.InfoContainer}>
            {stats.slice(0, 2).map((info, index) => (
              <View key={`state-${index}`}>
                <CustomText style={[styles.StatDescriptionText, { color: colors.palette.greyBDB }]}>{info.title}</CustomText>
                <View style={styles.StatDataWrapper}>
                  <CustomImage style={styles.StatIcon} source={images[info.icon]} />
                  <CustomText style={styles.StatText}>{convertNumberToCommasKLC(info.value, false, true)}</CustomText>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        <CustomGradient colors={['#3A4650', '#1B242B']} useAngle={true} angle={90} style={styles.CashItemContainer}>
          <View style={{ backgroundColor: '#4F5E6B', borderRadius: 10 }}>
            <SmallCupIcon />
          </View>
          <CustomText style={[styles.ValueText, styles.PrizeText]}>{` \u20B9 ${convertNumberToCommasKLC(200, true, false)}`}</CustomText>
        </CustomGradient>

        {true ? (
          <CustomGradient
            colors={[colors.palette.redD7, colors.palette.redE4, colors.palette.redA80]}
            useAngle={true}
            angle={90}
            style={[styles.GameTypeBadge, gameTypeBadge['plo']]}
          >
            <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT['plo']}</CustomText>
          </CustomGradient>
        ) : (
          <View style={[styles.GameTypeBadge, gameTypeBadge['texas']]}>
            <CustomText style={styles.GameTypeBadgeText}>{GAME_VARIANT['texas']}</CustomText>
          </View>
        )}
      </CardView>
    )
  },
  (prevProps, nextProps) => prevProps.item !== nextProps.item,
)
