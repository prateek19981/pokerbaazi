import React, { useCallback } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImage, GenericErrorLottie, LoadProgress, ScreenHeader, useNpsTabBarHeight } from '@components'
import { styles } from './offers.style'
import FastImage from 'react-native-fast-image'
import { FlatList, Text, View } from 'react-native'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { Button } from 'react-native-elements'
import { Tooltip } from '../../../components/tooltip/tooltip'
import { useNavigation } from '@react-navigation/core'
import { translate } from '../../../i18n'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'

const ITEM_HEIGHT = 125

const customProps = {
  dropDownHeight: 70,
  dropDownWidth: 140,
}

export interface SpecialSeriesOffersProps {}

export const Offers: React.FunctionComponent<SpecialSeriesOffersProps> = observer(() => {
  const tabBarHeight = useBottomTabBarHeight()
  const store = useStores()
  useNpsTabBarHeight(tabBarHeight)
  const navigation = useNavigation()
  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const offers = tabsInfo?.offers
  const { personalInformation } = store.UserStore

  const applyForCoupan = (offer) => {
    store.PaymentStore.updateMinDepositForApplyiedCode(Number(offer.minimumDeposit))
    store.PaymentStore.updateAppliedDepositCode(offer.offerName)
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash', { coupanApplied: true })
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  const renderItem = useCallback((item, index) => {
    const renderPopover = () => (
      <View style={styles.DropDownContentContainer}>
        <View style={styles.DropDownItem1}>
          <Text style={styles.DropDownText1}>Min Deposit</Text>
          <Text style={styles.DropDownText1}>Coins Criteria</Text>
          <Text style={styles.DropDownText1}>Expiry</Text>
        </View>
        <View style={styles.DropDownItem3}>
          <Text style={styles.DropDownText2}>{'\u20B9'}{item.minimumDeposit}</Text>
          <Text style={styles.DropDownText2}>{item.coinsCriteria}</Text>
          <Text style={styles.DropDownText2}>{item.offerExpiry}</Text>
        </View>
      </View>
    )

    return (
      <View style={styles.ItemContainer}>
        <CardView>
          <View style={styles.SecondCardContainer}>
            {item.featured ? (
              <View
                style={[
                  styles.RegistrationTextContainer,
                  { backgroundColor: colors.palette.blue04 },
                ]}
              >
                <Text
                  style={{
                    fontSize: 12,
                    color: colors.palette.white,
                  }}
                >
                  Featured
                </Text>
              </View>
            ) : null}
            <View style={styles.CouponCodeContainer}>
              <Tooltip
                skipAndroidStatusBar={true}
                pointerColor={colors.palette.white}
                containerStyle={styles.DropDownContainer}
                backgroundColor={colors.palette.white}
                overlayColor={colors.palette.transparent}
                popover={renderPopover()}
                height={customProps.dropDownHeight}
                width={customProps.dropDownWidth}
                toggleOnPress={!(item.isApplied || item.isExpired)}

              >
                <View style={styles.CouponCode}>
                  <CustomImage
                    resizeMode={FastImage.resizeMode.contain}
                    style={styles.CouponIcon}
                    source={images['image_offer']}
                  />
                  <Text style={styles.TextMinion}>{item.offerName}</Text>

                  <Icon name={'info-icon-big'} size={14} style={{ marginLeft: 6 }} color={colors.palette.greyA2} />
                </View>
              </Tooltip>
            </View>

            <View style={styles.BonusDetail}>
              <View style={styles.DescriptionBox}>
                <Text style={styles.BonusDetailText}>{item.offerDescription}</Text>
              </View>
              <View style={styles.ButtonView}>
                <Button
                  disabledStyle={styles.DisableStyle}
                  disabledTitleStyle={styles.DisableText}
                  title={'APPLY'}
                  type={'outline'}
                  titleStyle={{
                    ...styles.ApplyButtonText,
                    color: colors.palette.black00,
                  }}
                  buttonStyle={{
                    ...styles.ApplyButton,
                    borderColor: colors.palette.black00,
                  }}
                  onPress={() => applyForCoupan(item)}
                />
              </View>
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [])

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noOfferAvailable`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  if (!offers && !isLoading) {
    return (
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          {offers?.mainBannerUri && (
            <CustomImage
              resizeMode={FastImage.resizeMode.contain}
              style={styles.MainBanner}
              source={{ uri: offers.mainBannerUri }}
            />
          )}
          <FlatList
            data={offers?.items || []}
            renderItem={({ item, index }) => renderItem(item, index)}
            keyExtractor={(item, index) => String(index)}
            contentContainerStyle={styles.FlatListContentContainer}
            getItemLayout={getItemLayout}
            ListEmptyComponent={listEmptyComponent}
          />
        </>
      )}
    </SafeAreaView>
  )
})
