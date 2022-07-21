import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, RefreshControl, ScrollView, Text, View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import {
  CardView,
  CustomImage,
  CustomTouchableOpacity,
  HeaderAddCashButton,
  LoadProgress,
  ProfileCard,
  ScreenHeader,
  TinyCarousel,
} from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { makeStyles } from './cashier-main.styles'
import { HowToPlayTile } from '../../lobby-home/components/how-to-play-tile-view/how-to-play-tile-view'
import { SNACKBAR_STATUS } from '@constants'
import { Device } from '@baazi-games/rn-utils-device'

export interface CashierMainFreeProps {}

const screenId = 'CashierMainFree'

export const CashierMain: React.FunctionComponent<CashierMainFreeProps> = observer(() => {

  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const isMounted = useRef(false)

  const { avatarImage } = store.AuthStore
  const { totalBalance, practiceChips } = store.CashierStore
  const cashierBanners = store.AppConfigStore.cashierBanners
  const playStoreHideDetails = store.AppStaticConfigStore.playStoreHideDetails

  const initCashierInfo = async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setLoading
    loaderSetter(true)
    await store.CashierStore.getCashierData(screenId, true)
    loaderSetter(false)
  }

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])

  useEffect(() => {
    !playStoreHideDetails && !Device.isSchool && store.AppBannersStore.showBanner(true)
  }, [])

  useFocusEffect(
    useCallback(() => {
      (async () => {
        await initCashierInfo()
      })()
      return () => {
        const task = InteractionManager.runAfterInteractions(() => {
          isMounted.current && setLoading(true)
          task.cancel()
        })
      }
    }, []),
  )

  const onRefresh = useCallback(async () => {
    await initCashierInfo(true)
  }, [])

  const onWithdrawPress = () => {
    const mobile = store.UserStore.personalInformation.mobile
    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_WITHDRAW_CLICKED, store.AuthStore, { userContactNumber: `${mobile}` })
    trackCustomEventFirebase(TRACK_EVENTS.POKER_FREE_WITHDRAW_CLICKED, store.AuthStore, {})
    if (totalBalance < 100) {
      store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'accountApi.postWithdrawAmountAtLeastFailed' })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }

  const onClaimPracticeChipsPress = () => {
    store.CashierStore.claimPracticeChips(screenId)
  }

  const CashBalanceSection = () => {
    return (
      <CardView style={styles.CardView}>
        <View>
          <Text style={styles.TotalBalanceLabel}>Winnings</Text>
          <View style={styles.TotalBalanceContainer}>
            <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
            <Text style={styles.TotalBalance}>{`\u20B9${convertNumberToCommasKLC(totalBalance, false, true)}`}</Text>
          </View>
        </View>
        <CustomTouchableOpacity onPress={onWithdrawPress} style={styles.FreeWithdrawButton}>
          <Text style={styles.ButtonText}>{translate('cashier.withdraw')}</Text>
        </CustomTouchableOpacity>
      </CardView>
    )
  }

  const OtherBalanceSection = () => {
    return (
      <CardView style={[styles.CardView, { marginBottom: 16 }]}>
        <View>
          <Text style={styles.TotalBalanceLabel}>Practice Chips</Text>
          <View style={styles.TotalBalanceContainer}>
            <CustomImage style={styles.BuyInIcon} source={images['image_chip']} />
            <Text style={styles.TotalBalance}>{`\u20B9${convertNumberToCommasKLC(practiceChips, false, true)}`}</Text>
          </View>
        </View>
        <CustomTouchableOpacity onPress={onClaimPracticeChipsPress} style={styles.FreeWithdrawButton}>
          <Text style={styles.ButtonText}>{'CLAIM CHIPS'}</Text>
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
          : <ScrollView refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}>
              <ProfileCard containerStyle={{ marginHorizontal: 16 }}/>
              {playStoreHideDetails ? null
                : <>
                    <TinyCarousel tournamentBanners={cashierBanners} from={screenId}/>
                    <CashBalanceSection/>
                  </>
              }
              <OtherBalanceSection/>
              <HowToPlayTile />
              {playStoreHideDetails ? null : <CustomImage source={images.image_cashier_footer} style={styles.FooterImage}/>}
              <View style={styles.PaddingBottom} />
            </ScrollView>
      }
    </View>
  )
})
