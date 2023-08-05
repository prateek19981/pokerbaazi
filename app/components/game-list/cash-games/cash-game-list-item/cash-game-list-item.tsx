import React, { memo, useCallback, useRef } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, Device, images } from '@utils'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, GameVariantColorPresets, GameVariants } from '@constants'
import { colors, useTheme } from '@theme'
import { AnimationType, CustomImage, CustomPressable, CustomText } from '../../../custom-native-components'

import { ListItemProps } from './cash-game-list-item.props'
import { CARD_HEIGHT, CARD_HEIGHT_WITH_FOOTER, makeStyles } from './cash-game-list-item.styles'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { Icon } from '../../../icon'
import { translate } from '@translate'
import {
  CashGameListItemFeatureTooltip,
  CashGameListItemFeatureTooltipRef,
  FEATURE_TOOL_TIP,
} from '../cash-game-list-item-feature-tooltip/cash-game-list-item-feature-tooltip'

const darkShimmerColors = [colors.palette.black1C, colors.palette.grey1D, colors.palette.black1C]
const lightShimmerColors = [colors.palette.greyEC, colors.palette.greyFA, colors.palette.greyEC]

const featuredInfoData = {
  rabbit: {
    iconName: 'rabbit',
    header: 'homeCashGame.rabbitHeader',
    description: 'homeCashGame.rabbitDescription',
    descriptionLong: 'homeCashGame.rabbitDescriptionLong',
    showMore: false,
    showMoreText: 'homeCashGame.rabbitShowMoreText',
    height: 70,
    width: 230,
  },
  turbo: {
    iconName: 'turbo',
    header: 'homeCashGame.turboHeader',
    description: 'homeCashGame.turboDescription',
    descriptionLong: 'homeCashGame.turboDescriptionLong',
    showMore: false,
    showMoreText: 'homeCashGame.turboShowMoreText',
    height: 56,
    width: 220,
  },
  rit: {
    iconName: 'rit',
    header: 'homeCashGame.ritHeader',
    description: 'homeCashGame.ritDescription',
    descriptionLong: 'homeCashGame.ritDescriptionLong',
    showMore: false,
    showMoreText: 'homeCashGame.ritShowMoreText',
    height: 70,
    width: 230,
  },
  replayer: {
    iconName: 'replay',
    header: 'homeCashGame.replayerHeader',
    description: 'homeCashGame.replayerDescription',
    descriptionLong: 'homeCashGame.replayerDescriptionLong',
    showMore: false,
    showMoreText: 'homeCashGame.replayerShowMoreText',
    height: 70,
    width: 230,
  },
  leaderboard: {
    iconName: '',
    header: 'homeCashGame.leaderboardsHeader',
    description: 'homeCashGame.leaderboardsDescription',
    descriptionLong: 'homeCashGame.leaderboardsDescriptionLong',
    showMore: false,
    showMoreText: 'homeCashGame.leaderboardsShowMoreText',
    height: 60,
    width: 230,
  },
}

const TOOLTIP_ADJ = Device.isAndroid ? 40 : 0

const getTranslation = (key = '') => {
  return translate(key) || key
}

const getBlindsText = (item) => {
  if (item) {
    const smallBlindText = convertNumberToCommasKLC(item.smallBlind || 1, true, false, false, false)
    const bigBlindText = convertNumberToCommasKLC(item.bigBlind || 1, true, false, false, false)
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return 0
  }
}

const DataItem = (props: any) => {
  const {
    type,
    ImageSource,
    label,
    value,
    containerStyle,
    styles,
    activeTableCount = 0,
    isLoading = false,
    isDark = false,
    iconType = 'image',
    testID,
  } = props
  const showActiveTableBadge: boolean = label === 'Blinds' && activeTableCount
  const isDataLoading = isLoading && ['Min Buy-in', 'Playing'].includes(label)
  const shimmerColors = isDark ? darkShimmerColors : lightShimmerColors
  if (type === 'big-label') {
    return (
      <View testID={`${testID}-${label}-big-label`} style={containerStyle}>
        <View style={styles.BigLabelContainer}>
          <CustomText style={styles.BigLabelContentValue}>{value}</CustomText>
        </View>
        <CustomText style={styles.BigLabelContentText}>{label}</CustomText>
      </View>
    )
  } else {
    return (
      <View style={containerStyle}>
        <View testID={`${testID}-${label}-image`} style={styles.ContentIconContainer}>
          {iconType === 'image' ? (
            <CustomImage style={styles.ContentIcon} source={ImageSource} />
          ) : (
            <ImageSource width={14} height={14} style={styles.ContentIconSvg} />
          )}
        </View>
        <View style={styles.PlayingCountContainer}>
          {!isDataLoading ? (
            <CustomText testID={`${testID}-${label}-${value}`} style={styles.ContentValue}>
              {value}
            </CustomText>
          ) : (
            <CustomShimmerPlaceholder style={styles.ShimmerValuePlaceholder} shimmerColors={shimmerColors} />
          )}
          {showActiveTableBadge ? (
            <View testID={`${testID}-${label}-active-badge`} style={styles.PlayingIconWrapper}>
              <CustomImage style={styles.PlayingIcon} source={images['image_open_table_white']} />
              <CustomText style={styles.PlayingIconValue}>{activeTableCount}</CustomText>
            </View>
          ) : null}
        </View>
        <CustomText testID={`${testID}-${label}`} style={styles.ContentText}>
          {label}
        </CustomText>
      </View>
    )
  }
}

const GameTypeBadge = ({ gameId = 1, styles, testID }) => {
  return (
    <View
      testID={`${testID}-game-type-badge`}
      style={[styles.GameTypeBadge, GameVariantColorPresets[gameId], gameId === GAME_ID.SUPER_HOLD_EM && styles.GameTypeBadgeSuperHoldem]}
    >
      <CustomText style={styles.GameTypeBadgeText}>{GameVariants[gameId] || GameVariants[1]}</CustomText>
    </View>
  )
}

const FeaturedIcon = ({ styles, isDark, name, featureTooltipRef }) => {
  const onPress = useRef((e) => {
    const data = {
      visible: true,
      header: featuredInfoData[name]?.header,
      description: featuredInfoData[name]?.description,
      descriptionLong: featuredInfoData[name]?.descriptionLong,
      showMore: featuredInfoData[name]?.showMore,
      translate: true,
      showMoreText: featuredInfoData[name]?.showMoreText,
      height: featuredInfoData[name]?.height,
      width: featuredInfoData[name]?.width,
      top:
        e.nativeEvent.pageY -
        featuredInfoData[name]?.height -
        e.nativeEvent.locationY -
        (CARD_HEIGHT_WITH_FOOTER - CARD_HEIGHT) -
        TOOLTIP_ADJ,
      left: e.nativeEvent.pageX - e.nativeEvent.locationX - 16,
    } as FEATURE_TOOL_TIP
    featureTooltipRef.current.setTooltipData(data)
  }).current

  return (
    <CustomPressable onPress={onPress} animated={false} hitSlop={styles.FeatureIconContainerHitSlop} style={styles.FeatureIconContainer}>
      <Icon
        name={featuredInfoData[name]?.iconName}
        size={16}
        style={styles.FeatureIcon}
        color={isDark ? colors.palette.grey8B : colors.palette.grey4F4F}
      />
    </CustomPressable>
  )
}

const InformationFooter = ({ styles, isDark, rabbit, replayer, turbo, lbPrize, rit, featureTooltipRef }) => {
  const leaderboardDescription = lbPrize
    ? getTranslation(featuredInfoData['leaderboard']?.description).replace('__LB_PRIZE__', `${convertNumberToCommasKLC(lbPrize)}`)
    : ''

  const onLeaderboardPress = useRef((e) => {
    const data = {
      visible: true,
      header: getTranslation(featuredInfoData['leaderboard']?.header),
      description: leaderboardDescription,
      descriptionLong: featuredInfoData['leaderboard']?.descriptionLong,
      showMore: false,
      translate: false,
      showMoreText: featuredInfoData['leaderboard']?.showMoreText,
      height: featuredInfoData['leaderboard']?.height,
      width: featuredInfoData['leaderboard']?.width,
      top:
        e.nativeEvent.pageY -
        featuredInfoData['leaderboard']?.height -
        e.nativeEvent.locationY -
        (CARD_HEIGHT_WITH_FOOTER - CARD_HEIGHT) -
        TOOLTIP_ADJ,
      left: e.nativeEvent.pageX - e.nativeEvent.locationX,
    } as FEATURE_TOOL_TIP
    featureTooltipRef.current.setTooltipData(data)
  }).current

  return (
    <View style={styles.CardViewFooter}>
      <View style={styles.FeatureContainer}>
        {rabbit ? <FeaturedIcon name={'rabbit'} styles={styles} isDark={isDark} featureTooltipRef={featureTooltipRef} /> : null}
        {replayer ? <FeaturedIcon name={'replayer'} styles={styles} isDark={isDark} featureTooltipRef={featureTooltipRef} /> : null}
        {rit ? <FeaturedIcon name={'rit'} styles={styles} isDark={isDark} featureTooltipRef={featureTooltipRef} /> : null}
        {turbo ? <FeaturedIcon name={'turbo'} styles={styles} isDark={isDark} featureTooltipRef={featureTooltipRef} /> : null}
      </View>
      {lbPrize ? (
        <CustomPressable animated={false} style={styles.LeaderboardInfoContainer} onPress={onLeaderboardPress}>
          <View style={styles.LeaderboardEdge} />
          <CustomImage source={images.image_cash_item_leaderboard} style={styles.LeaderboardPrizeIcon} />
          <CustomText style={styles.LeaderboardPrizeText}>{`Win ${convertNumberToCommasKLC(lbPrize)} Daily`}</CustomText>
        </CustomPressable>
      ) : null}
    </View>
  )
}

const PracticeGameBadge = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.PracticeGameContainer}>
      <View style={styles.PracticeGameBadge}>
        <CustomText style={styles.PracticeGameBadgeText}>PRACTICE GAME</CustomText>
      </View>
      <CustomText style={styles.PracticeGameBadgeHelperText}>Play for free & practice your skills</CustomText>
    </View>
  )
}

const VipBadge = (props: any) => {
  const { styles, imageUrl, imageWidth = 0, imageHeight = 0 } = props
  return (
    <View style={styles.CardViewGradient}>
      <View style={styles.VipTagView}>
        <CustomImage resizeMode={'contain'} style={{ width: imageWidth, height: imageHeight }} source={{ uri: imageUrl }} />
      </View>
    </View>
  )
}

const GameListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    item,
    onPress,
    onLongPress,
    gameListType = GAME_LIST_TYPE.CASH_GAME,
    activeTableCount = 0,
    isLoading = false,
    isRecentlyPlayed = false,
    containerStyle,
  } = props

  const {
    gameId = 0,
    playersCount = 0,
    minBuyIn = 0,
    coinType = COIN_TYPE.CASH,
    imageUrl,
    imageWidth,
    imageHeight,
    listType,
    roomName,
    newGameEngine,
    configId,
    lbPrize,
    turbo,
    rit,
    rabbit,
    replayer,
  } = item

  const isPracticeGame = coinType === COIN_TYPE.PRACTICE

  const showFooter = !isPracticeGame && (lbPrize || rit || turbo || rabbit || replayer)

  const showCustomPracticeBadge = isPracticeGame && gameListType === GAME_LIST_TYPE.CASH_GAME

  const onItemPress = useCallback(() => {
    onPress(item)
  }, [item])

  const onItemLongPress = useRef(() => {
    onLongPress(item)
  }).current

  const featureTooltipRef = useRef<CashGameListItemFeatureTooltipRef>(null)

  const dataItems = [
    {
      key: 'blinds',
      type: 'default',
      iconType: 'image',
      ImageSource: images.image_games_chip,
      value: getBlindsText(item),
      label: 'Blinds',
      containerStyle: styles.TopContent,
      activeTableCount,
    },
    {
      key: 'playing',
      type: 'default',
      iconType: 'image',
      ImageSource: images.image_games_tournament_players,
      value: playersCount || 0,
      label: 'Playing',
      containerStyle: styles.MiddleContent,
      activeTableCount,
    },
    isPracticeGame
      ? {
          key: 'min-buy-in',
          type: 'big-label',
          value: 'FREE',
          label: 'Buy-in',
          containerStyle: styles.BottomContentFree,
          activeTableCount,
        }
      : {
          key: 'min-buy-in',
          type: 'default',
          iconType: 'image',
          ImageSource: images.image_games_tournament_entry,
          value: convertNumberToCommasKLC(minBuyIn, true, false, false),
          label: 'Min Buy-in',
          containerStyle: styles.BottomContent,
          activeTableCount,
        },
  ]

  const testID = `games-lobby-cash-item-${gameId}-${getBlindsText(item)}`

  return (
    <CustomPressable
      testID={testID}
      unstable_pressDelay={150}
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      cardView={true}
      onPress={onItemPress}
      onLongPress={onItemLongPress}
      style={[
        styles.Container,
        styles.CardView,
        showCustomPracticeBadge && styles.CardViewCustomPractice,
        containerStyle,
        showFooter && styles.CardViewWithFooter,
        gameId === GAME_ID.SUPER_HOLD_EM && styles.SuperCardViewGradient,
      ]}
    >
      {imageUrl ? <VipBadge styles={styles} imageUrl={imageUrl} imageWidth={imageWidth} imageHeight={imageHeight} /> : null}

      {newGameEngine && !Device.isRelease ? (
        <CustomText style={styles.TestLabel}>
          {roomName} || {configId} || {coinType === COIN_TYPE.CASH ? 'Cash' : 'Play Chips'}
        </CustomText>
      ) : null}

      <View style={styles.DetailsContainer}>
        {showCustomPracticeBadge && <View style={styles.PracticeIndicator} />}

        <View style={styles.ContentContainer}>
          {dataItems.map((dataItem) => (
            <DataItem key={dataItem.key} {...dataItem} styles={styles} isLoading={isLoading} isDark={isDark} testID={testID} />
          ))}
        </View>
      </View>

      {showCustomPracticeBadge ? <PracticeGameBadge styles={styles} /> : null}

      <GameTypeBadge testID={testID} gameId={gameId} styles={styles} />

      {showFooter ? (
        <>
          <InformationFooter
            styles={styles}
            isDark={isDark}
            lbPrize={lbPrize}
            rit={rit}
            turbo={turbo}
            rabbit={rabbit}
            replayer={replayer}
            featureTooltipRef={featureTooltipRef}
          />
          <CashGameListItemFeatureTooltip ref={featureTooltipRef} />
        </>
      ) : null}
    </CustomPressable>
  )
}

export const CashGameListItem = memo(GameListItemComponent)
