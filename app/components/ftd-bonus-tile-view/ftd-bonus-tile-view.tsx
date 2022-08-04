import React from 'react'
import { View, Text, ImageBackground } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { images } from '@utils'

import { CardView } from '../card-view'
import { CustomImage } from '../custom-image'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { styles } from './ftd-bonus-tile-view-styles'

const buttonsConfig = (code) => {
  return {
    buttons: {
      leftButton: {
        title: "View Details",
        navigateTo: "BrowserView",
        navigationParams: {
          uri: config.FTD_BONUS_DETAILS,
          showHeader: true,
          title: 'Welcome Bonus'
        }
      },
      rightButton: {
        title: "Get Bonus Now",
        navigateTo: "CashierAddCash",
        navigationParams: { couponApplied: code, couponMinDeposit: 0 }
      },
    }
  }
}

const ArrowIcon = () => <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />

const BannerFooter = ({ config }) => {
  const { buttons } = config()
  const navigation = useNavigation()

  const onLeftActionPress = () => {
    navigation.navigate(buttons.leftButton.navigateTo, buttons.leftButton.navigationParams)
  }

  const onRightActionPress = () => {
    navigation.navigate(buttons.rightButton.navigateTo, buttons.rightButton.navigationParams)
  }

  return (
    <View style={styles.TileFooter}>
      {
        buttons.leftButton
          ? <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
            <Text style={styles.NoWinningPlayEarnText}>{buttons.leftButton.title}</Text>
            <ArrowIcon />
          </CustomTouchableOpacity> : null
      }
      {buttons.rightButton
        ? (
          <>
            <View style={styles.Divider} />
            <CustomTouchableOpacity onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
              <Text style={styles.NoWinningPlayEarnText}>{buttons.rightButton.title}</Text>
              <ArrowIcon />
            </CustomTouchableOpacity>
          </>
          ) : null
      }
    </View>
  )
}
export const FTDBonusTileView = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { ftdFeaturedCode, ftdPromotionMsg } = store.UserStore.ftdBonus
  const onContainerPress = () => navigation.navigate('CashierAddCash', { couponApplied: ftdFeaturedCode, couponMinDeposit: 0 })

  const TileView = () => (
    <View style={styles.ImageBgContentContainer}>
      <CustomImage resizeMode={'contain'} source={images['image_bonus']} style={styles.WinningHeaderIcon} />
      <View style={styles.WinningTitleContainer}>
        <Text style={styles.TitleText}>Add Cash To Claim Bonus</Text>
        <Text style={styles.WinningSubTitleText}>{ftdPromotionMsg}</Text>
      </View>
    </View>
  )

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
      <ImageBackground
        source={images['ftd_home_bg']}
        style={styles.ImageBgStyle}
        imageStyle={styles.ImageBgImageStyle}
      >
        <TileView />
      </ImageBackground>
      <BannerFooter config={() => buttonsConfig(ftdFeaturedCode)}/>
    </CardView>
  )
})
