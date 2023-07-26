import React, { FunctionComponent, useCallback } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomText, ScreenHeader } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './account-ledger.styles'

const ITEM_HEIGHT = 149

interface FieldProps {
  name: string
  value: number
}

const Field = (props: FieldProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { name = '', value = 0 } = props
  return (
    <View style={styles.FieldContainer}>
      <CustomText style={styles.FieldName}>{name} </CustomText>
      <CustomText numberOfLines={1} style={styles.FieldValue}>₹{convertNumberToCommasKLC(value, false, true)}</CustomText>
    </View>
  )
}

const AccountLedgerItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CardView style={styles.Container}>
      <View style={styles.ItemHeader}>
        <CustomText style={styles.HeaderLeftText}>{`${props.transactionType}: ₹${convertNumberToCommasKLC(props.transactionAmount, false, true)}`}</CustomText>
        <CustomText style={styles.HeaderRightText}>{props.date}</CustomText>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.ItemBodyFieldsContainer}>
          <Field name={'Total deposits:'} value={props.totalDeposits}/>
          <Field name={'Total withdrawals:'} value={props.totalWithdrawals}/>
          <Field name={'Taxable withdrawals:'} value={props.totalTaxableWithdrawals}/>
        </View>
        <View style={styles.ItemBodyFieldsContainer}>
          <Field name={'Eligible without tax:'} value={props.withDrawableAmountWithoutTax}/>
          <Field name={'Tax exemption left:'} value={props.taxExemption}/>
          <Field name={'Total eligible without tax:'} value={props.totalEligibleAmountWithoutTax}/>
        </View>
      </View>
    </CardView>
  )
}

export const AccountLedger: FunctionComponent = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()
  const { withdrawableDeposit } = rootStore.LockedAmountStore

  const renderItem = useCallback(({ item }) => {
    return <AccountLedgerItem {...item}/>
  }, [])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.ScreenContainer}>
      <ScreenHeader title={'Tax Ledger'} />
      {withdrawableDeposit.length === 0 ? (
        <View style={[styles.FullFlex, styles.Center]}>
          <CustomText style={styles.NoDataText}>No Data Available</CustomText>
        </View>
      ) : (
        <FlatList
          data={withdrawableDeposit}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          keyExtractor={(item, index) => `${index}`}
        />
      )}
    </View>
  )
})
