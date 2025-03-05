import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  GenericErrorLottie,
  Icon,
  IconHeader,
  LoadProgress,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { AccountLedgerItem } from './account-ledger-item'

import { makeStyles } from './account-ledger-v2.styles'
import { addCommasToNumber, images } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { getImage } from '@assets'
import { translate } from '@translate'

const ITEM_HEIGHT = 185
export const AccountLedger: FunctionComponent = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const rootStore = useStores()
  const { withdrawableDeposit, getWithDrawableBalance } = rootStore.LockedAmountStore
  const { fyTdsSettlementSummary } = rootStore.CashierStore
  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await getWithDrawableBalance()
      setIsLoading(false)
    })()
  }, [])

  const isWinningPlayer = amountToBeDeducted > 0

  const navigation = useNavigation()

  const renderItem = useCallback(({ item }) => <AccountLedgerItem {...item} />, [])

  const getItemLayout = useCallback(
    (data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }),
    [ITEM_HEIGHT]
  )

  const handleResetNavigation = () => {
    navigation.navigate('TaxLedgerReset')
  }

  const renderHeader = () => {
    if (!fyTdsSettlementSummary || isDeducted) return null
    return isWinningPlayer
      ? (
        <>
          <CustomView style={styles.HeaderContainer}>
            <CustomView style={styles.TDSApplicableContainer}>
              <CustomText style={styles.TdsApplicableAmount}>{`₹${addCommasToNumber(amountToBeDeducted)}`}</CustomText>
              <CustomText style={styles.TdsApplicableSubText}>{'TDS Deduction Applicable on 31st March, 2025'}</CustomText>
              <CustomText style={styles.TdsDeductionMsg}>
                {'This is the TDS applicable on your current net winnings and will be deducted from your balance on 31st March 2025.'}
              </CustomText>
            </CustomView>
          </CustomView>
          <CustomTouchableOpacity style={styles.SeeHow} activeOpacity={1} onPress={handleResetNavigation}>
            <CustomText style={styles.SeeHowText}>See how this works</CustomText>
            <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
          </CustomTouchableOpacity>
        </>
      )
      : (
        <CustomTouchableOpacity onPress={handleResetNavigation} style={styles.TDSAlertRow}>
          <CustomImage source={getImage('image_tds_applicable')} style={styles.CardIconOffset} />
          <View style={styles.ButtonTextContainer}>
            <CustomText style={styles.OtherGreyStaticText}>Auto TDS Deduction</CustomText>
            <CustomText style={styles.OtherGreySubText}>
              As per Govt. mandate, TDS applicable on net winnings will be deducted as on 31st March 2025.
            </CustomText>
          </View>

          <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
        </CustomTouchableOpacity>
      )
  }

  const ListFooterComponent = () => <CustomView style={styles.ListFooterHeight} />

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={'No Data Available'}
      lottieSource={images.image_no_results}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.ScreenContainer}>
      <ScreenHeader title={'Tax Ledger'} />
      {isLoading
        ? (
          <LoadProgress visible={true} />
        )
        : (
          <FlatList
            overScrollMode="never"
            bounces={false}
            ListEmptyComponent={listEmptyComponent}
            data={withdrawableDeposit}
            ListHeaderComponent={renderHeader()}
            renderItem={renderItem}
            getItemLayout={getItemLayout}
            keyExtractor={(item, index) => `${index}`}
            ListFooterComponent={ListFooterComponent}
          />
        )}
    </View>
  )
})
