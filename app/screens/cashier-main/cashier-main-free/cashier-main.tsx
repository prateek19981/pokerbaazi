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
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEvent, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { makeStyles } from './cashier-main.styles'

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
  const cashierBanners = store?.AppConfigStore?.cashierBanners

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

  const onWithdrawPress = (isCommission = false, text, section) => {
    trackCustomEvent(TRACK_EVENTS.WITHDRAW_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )
    store.AppBannersStore.showBanner(true)
    console.log('Withdraw Pressed')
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
        <CustomTouchableOpacity onPress={() => onWithdrawPress(false, translate('cashier.withdraw'), "Cash Balance Section")} style={styles.FreeWithdrawButton}>
          <Text style={styles.ButtonText}>{translate('cashier.withdraw')}</Text>
        </CustomTouchableOpacity>
      </CardView>
    )
  }

  const OtherBalanceSection = () => {
    return (
      <CardView style={styles.CardView}>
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

  const onPressJoinVip = async () => {
    const mobile = store.UserStore.personalInformation.mobile
    trackEventCleverTap(TRACK_EVENTS.POKER_FREE_VIP_CLICKED, store.AuthStore, { userContactNumber: `${mobile}` })
    store.AppBannersStore.showBanner(true)
  }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        centerComponent={<></>}
        onPressJoinVip={onPressJoinVip}
        avatarImage={avatarImage}
        containerStyle={styles.HeaderContainer}
        showUsername={false}
        leftContainerStyle={styles.LeftContainerLarge}
      />
      {
        isLoading && !isRefreshing
          ? <LoadProgress visible={true} />
          : <ScrollView refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}>
              <ProfileCard containerStyle={{ marginHorizontal: 16 }}/>
              <TinyCarousel tournamentBanners={cashierBanners} from={screenId}/>
              <CashBalanceSection/>
              <OtherBalanceSection/>
              <CustomImage source={images.image_cashier_footer} style={styles.FooterImage}/>
              <View style={styles.PaddingBottom} />
            </ScrollView>
      }
    </View>
  )
})
