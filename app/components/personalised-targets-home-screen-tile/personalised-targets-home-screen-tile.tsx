import React, { ReactElement, useMemo, useRef } from 'react'
import { View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { addCommasToNumber, Device, fixedToDecimal, getCountDownTime, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { SVGS } from '@assets'

import { CustomHorizontalList } from '../custom-horizontal-list'

import { CustomImage, CustomShadowedView, CustomText, CustomTouchable } from '../custom-native-components'
import { PersonalisedTargetsPrizeItem } from '../personalised-targets-prize-item'
import { CustomProgressBar } from '../custom-progress-bar'

import { styles } from './personalised-targets-home-screen-tile.styles'

interface PersonalisedTargetsHomeScreenTileProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
}

type HomeScreenTileProps = {
  targetData: HomeScreenTileDataType | any
}

const HomeScreenTile: React.FunctionComponent<HomeScreenTileProps> = (props) => {
  const navigation = useNavigation()

  const store = useStores()

  const { targetData } = props
  const { expireOn, activeMilestone, totalEligibleCoins, targetId, targetName } = targetData || {}

  const onPress = () => {
    trackEventCleverTap(TRACK_EVENTS.TARGET_HOME_TILE_CLICKED, store.AuthStore, {
      targetId: targetId || '',
      targetName: targetName || ''
    })
    navigation.navigate('PersonalisedTargetDetails', { targetId })
  }

  const [percentageCompleted, coinsToEarn, expiresOn] = useMemo(() => {

    const expireTime = getCountDownTime(expireOn)
    const targetExpiry = expireTime.includes('s') ? '1m' : expireTime
    const progressPercentage = totalEligibleCoins < activeMilestone.coins
      ? Math.max(Math.min(100 * (totalEligibleCoins / activeMilestone.coins), 99.99), 0)
      : 100
    const coinsLeftToEarn = activeMilestone.coins - totalEligibleCoins

    return [
      fixedToDecimal(progressPercentage, 2, true),
      Math.max(coinsLeftToEarn, 0),
      targetExpiry
    ]

  }, [targetData])

  return (
    <CustomShadowedView style={Device.isAndroid && styles.ShadowContainer}>
      <CustomTouchable style={styles.Container} onPress={onPress} animated={false}>
        <View style={styles.HeaderContainer}>
          <View style={styles.EligibleCoinsContainer}>
            <CustomImage source={images.image_coins_stack} style={styles.CoinsImage} />
            <CustomText style={styles.EligibleCoinsText}>
              {`Eligible Coins: ${addCommasToNumber(fixedToDecimal(Math.max(totalEligibleCoins, 0), 2, true))}`}
            </CustomText>
          </View>

          <View style={styles.ExpiredInContainer}>
            <View style={styles.ExpiredInTextContainer}>
              <CustomText style={styles.ExpiredInText}>Expiring in
                <CustomText style={styles.ExpiredInValueText}> {expiresOn}</CustomText>
              </CustomText>
            </View>
            <View style={styles.RibbonBackground}>
              <View style={styles.RibbonView} />
            </View>
          </View>
        </View>

        <View style={styles.TargetsContainer}>
          <CustomImage source={images.image_target} contentFit={'cover'} style={styles.TargetImage} />
          <View style={styles.TargetsListContainer}>
            <CustomText style={styles.TargetHeaderText}>Earn Coins and Win</CustomText>
            {activeMilestone?.prizes?.map((prize: ObjectType, index: number) => (
              <PersonalisedTargetsPrizeItem
                key={`item-${index}`}
                prize={prize}
                showFullTitle={true}
                containerStyle={styles.TargetViewContainer}
                imageStyle={styles.TargetItemImage}
                textStyle={styles.TargetText}
              />
            ))}
          </View>
        </View>

        <CustomProgressBar progress={percentageCompleted} containerStyle={styles.ProgressContainer} />

        <View style={styles.FooterStyle}>
          <SVGS.Stars style={styles.Stars} />
          <CustomText style={styles.EarnText}>Earn </CustomText>
          <CustomImage contentFit={'contain'} source={images.money_coin} style={styles.MoreCoinsImage} />
          <CustomText style={styles.MoreCoinsText}>{` ${addCommasToNumber(fixedToDecimal(coinsToEarn, 2, true))} more`}</CustomText>
          <CustomText style={styles.EarnText}> coins to win prize</CustomText>
          <SVGS.Stars style={styles.StarsReverse} />
        </View>
      </CustomTouchable>
    </CustomShadowedView>
  )
}

export const PersonalisedTargetsHomeScreenTile = observer((props: PersonalisedTargetsHomeScreenTileProps) => {

  const { HeaderComponent, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props

  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { activeTargets = [] } = personalisedTargets
  const listKeyExtractor = useRef((_: ObjectType, index: number) => `RenderKey-${index}`).current

  const renderItem = useRef(({ item }) => (<HomeScreenTile targetData={item} />)).current
  if (activeTargets.length) {
    return (
      <>
        {PlotlineWidgetTop}
        <View style={containerStyle}>
          {HeaderComponent}
          <CustomHorizontalList
            keyExtractor={listKeyExtractor}
            containerStyle={styles.FlatListContainer}
            data={activeTargets}
            scrollEnabled={activeTargets?.length > 1}
            renderItem={renderItem}
            showIndicator={activeTargets?.length > 1}
          />
        </View>
        {PlotlineWidgetBottom}
      </>
    )
  }

  return null
})
