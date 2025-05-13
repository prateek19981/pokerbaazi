import React, { ReactElement, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Reanimated, { useAnimatedRef, useScrollViewOffset } from 'react-native-reanimated'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon, ReanimatedScrollView, ScreenHeaderScrollable, ScreenHeaderScrollableOverflow } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { convertNumberToCommasKLC } from '@services'
import { getImage } from '@assets'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { HeaderSection } from './components/header-section/header-section'
import TcsInfoModal from './components/tcs-info-modal/tcs-info-modal'
import { makeStyles } from './cashier-total-saving.style'

export const CashierTotalSavings: React.FC = observer(() => {
  const { colors } = useTheme()
  const store = useStores()
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)
  const scrollRef = useAnimatedRef<Reanimated.ScrollView>()
  const scrollOffset = useScrollViewOffset(scrollRef)
  const styles = makeStyles(colors)
  const totalCashbackSavings: Record<string, unknown> = store.CashierStore.totalCashbackSavings || {}
  const navigation = useNavigation()

  const totalCashbackSavingsConfig = store.AppStaticConfigStore.cashierConfig?.totalCashbackSavings
  const breakdownConfig = totalCashbackSavingsConfig?.breakdown
  const breakdownItems = breakdownConfig?.items || []
  const column1Name = breakdownConfig?.column1Name
  const column2Name = breakdownConfig?.column2Name
  const breakdownHeader = breakdownConfig?.header
  const breakdownDescription = breakdownConfig?.description
  const breakdownImage = breakdownConfig?.imageLink
  const modalTitle = totalCashbackSavingsConfig?.modal?.title
  const modalSubTitle = totalCashbackSavingsConfig?.modal?.subTitle
  const totalSavings = totalCashbackSavings?.totalSavings || 0

  const filteredRows = breakdownItems
    .filter((item) => {
      if (item.key === 'totalSavings') return false
      const value = totalCashbackSavings?.[item.key] || 0
      return Number(value) > 0
    })
    .map((item) => ({
      ...item,
      value: `₹${convertNumberToCommasKLC(Number(totalCashbackSavings?.[item.key]) || 0)}`
    }))

  const totalRowConfig = breakdownItems.find((item) => item.key === 'totalSavings')

  const onBackButtonPress = (): void => {
    navigation.goBack()
  }

  const rightComponent = (): ReactElement => (
    <CustomTouchableOpacity testID={'top-detailed-info-icon'} onPress={() => {
      setIsInfoModalVisible(true)
      trackEventCleverTap(TRACK_EVENTS.TOTAL_GIVEAWAY_INFO_CLICKED, store?.AuthStore, {
        source: store.NavigationState.currentRouteName
      })
    }}>
      <Icon name="header-question" color={colors.palette.white} size={20} />
    </CustomTouchableOpacity>
  )

  return (
    <CustomView style={styles.MainContainer}>
      <ScreenHeaderScrollableOverflow scrollY={scrollOffset} />
      <ScreenHeaderScrollable
        scrollY={scrollOffset}
        titleStyle={null}
        title={breakdownHeader}
        dividerOffset={50}
        rightComponent={rightComponent()}
        onBackButtonPress={onBackButtonPress}
        fadeTitleOnScroll={true}
        containerBackgroundColor={colors.palette.blue04}
      />
      <ReanimatedScrollView ref={scrollRef} scrollEventThrottle={16}>
        <HeaderSection
          scrollOffset={scrollOffset}
          heading={breakdownHeader}
          description={breakdownDescription}
          image={{ uri: breakdownImage }}
        />
        <Reanimated.View style={styles.BreakdownContainer}>
          <CustomView style={styles.ColumnHeaderRow}>
            <CustomText style={styles.ColumnHeaderText}>{column1Name}</CustomText>
            <CustomText style={styles.ColumnHeaderText}>{column2Name}</CustomText>
          </CustomView>
          {filteredRows.map((item, idx) => (
            <CustomView key={item.label} style={[styles.BreakdownRow, idx === filteredRows.length - 1 ? styles.LastBreakdownRow : null]}>
              <CustomImage
                source={{ uri: item.imageLink || '' }}
                style={styles.BreakdownImg}
              />
              <CustomText style={styles.BreakdownLabel}>{item.label}</CustomText>
              <CustomText style={styles.BreakdownValue}>{item.value}</CustomText>
            </CustomView>
          ))}
        </Reanimated.View>
      </ReanimatedScrollView>
      {Number(totalSavings) > 0 && (
        <CustomView style={styles.BreakdownTotalRow}>
          <CustomText style={styles.BreakdownTotalLabel}>{totalRowConfig?.label}</CustomText>
          <CustomText style={styles.BreakdownTotalValue}>{`₹${convertNumberToCommasKLC(Number(totalSavings))}`}</CustomText>
        </CustomView>
      )}
      <TcsInfoModal
        headerImage={getImage('image_total_savings')}
        title={modalTitle}
        subTitle={modalSubTitle}
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
      />
    </CustomView>
  )
})
