import React, { useCallback, useEffect, useRef, useState } from 'react'
import { RefreshControl, ScrollView, View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  HeaderAddCashButton,
  HowToPlayTile,
  LoadProgress,
  ProfileCard,
  ScreenHeader,
  TinyCarousel,
} from '@components'
import { convertNumberToCommasKLC, Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { SNACKBAR_STATUS } from '@constants'

import { makeStyles } from './cashier-main.styles'

export interface CashierMainFreeProps {}

const screenId = 'CashierMainFree'

export const CashierMain: React.FunctionComponent<CashierMainFreeProps> = observer(() => {

  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const isInitialDataFetched = useRef(false)

  const { avatarImage, activeAvatar, avatarExternalImage } = store.AuthStore
  const { totalBalance, practiceChips } = store.CashierStore
  const cashierBanners = store.AppConfigStore.cashierBanners
  const playStoreHideDetails = store.AppStaticConfigStore.playStoreHideDetails

  const initCashierInfo = async () => {
    await store.CashierStore.getCashierData(false)
  }

  useEffect(() => {
    !playStoreHideDetails && !Device.isSchool && store.AppBannersStore.showBanner(true)
  }, [])

  useEffect(() => {
    (async () => {
      if (isFocused) {
        const loaderSetter = isInitialDataFetched.current ? setRefreshing : setLoading
        loaderSetter(true)
        await initCashierInfo()
        loaderSetter(false)
        isInitialDataFetched.current = true
      }
    })()
  }, [isFocused])

  const onRefresh = useCallback(async () => {
    await initCashierInfo()
  }, [])

  const onWithdrawPress = () => {
    const mobile = store.UserStore.personalInformation.mobile

    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_WITHDRAW_CLICKED, store.AuthStore, { userContactNumber: `${mobile}` })
    if (totalBalance < store.WithDrawStore.minimumWithdrawLimit) {
      store.ToasterStore.showSnackbar(
        {
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.postWithdrawAmountInsufficientAmount',
          dynamicValues: { '__AMOUNT__': store.WithDrawStore.minimumWithdrawLimit }
        })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }

  const onClaimPracticeChipsPress = () => {
    store.CashierStore.claimPracticeChips()
  }

  const CashBalanceSection = () => {
    return (
      <CardView style={styles.CardView}>
        <View>
          <CustomText style={styles.TotalBalanceLabel}>Winnings</CustomText>
          <View style={styles.TotalBalanceContainer}>
            <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
            <CustomText style={styles.TotalBalance}>{`\u20B9${convertNumberToCommasKLC(totalBalance, false, true)}`}</CustomText>
          </View>
        </View>
        <CustomTouchableOpacity onPress={onWithdrawPress} style={styles.FreeWithdrawButton}>
          <CustomText style={styles.ButtonText}>{translate('cashier.withdraw')}</CustomText>
        </CustomTouchableOpacity>
      </CardView>
    )
  }

  const OtherBalanceSection = () => {
    return (
      <CardView style={styles.OtherBalanceCardView}>
        <View>
          <CustomText style={styles.TotalBalanceLabel}>Practice Chips</CustomText>
          <View style={styles.TotalBalanceContainer}>
            <CustomImage style={styles.BuyInIcon} source={images['image_chip']} />
            <CustomText style={styles.TotalBalance}>{`\u20B9${convertNumberToCommasKLC(practiceChips, false, true)}`}</CustomText>
          </View>
        </View>
        <CustomTouchableOpacity onPress={onClaimPracticeChipsPress} style={styles.FreeWithdrawButton}>
          <CustomText style={styles.ButtonText}>{'CLAIM CHIPS'}</CustomText>
        </CustomTouchableOpacity>
      </CardView>
    )
  }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />
    </View>
  )

  const getScreenHeader = () => {
    if (Device.isSchool) {
      return (
        <ScreenHeader
          title={'Cashier'}
          titleColor={colors.palette.black00}
          backButtonColor={colors.palette.black00}
          containerStyle={styles.HeaderContainer}
          leftContainerStyle={styles.LeftContainerLarge}
        />
      )
    } else {
      return (
        <ScreenHeader
          rightComponent={getRightComponent()}
          centerComponent={<></>}
          avatarImage={avatarImage}
          avatarExternalImage={avatarExternalImage}
          activeAvatar={activeAvatar}
          containerStyle={styles.HeaderContainer}
          showUsername={false}
          leftContainerStyle={styles.LeftContainerLarge}
        />
      )
    }
  }

  return (
    <View style={styles.Container}>
      {getScreenHeader()}
      {
        isLoading && !isRefreshing
          ? <LoadProgress visible={true} />
          : (
            <ScrollView refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}>
              <ProfileCard containerStyle={styles.ProfileCardContainer}/>
              {
                playStoreHideDetails ? null
                  : (
                    <>
                      <TinyCarousel items={cashierBanners} from={screenId}/>
                      <CashBalanceSection/>
                    </>
                    )
              }
              <OtherBalanceSection/>
              <HowToPlayTile source={'FREE_APP_CASHIER'}/>
              { playStoreHideDetails ? null : <CustomImage source={images.image_cashier_footer} style={styles.FooterImage}/> }
              <View style={styles.PaddingBottom} />
            </ScrollView>
            )
      }
    </View>
  )
})
