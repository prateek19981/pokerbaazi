import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { CardView } from '@components'
import { observer } from 'mobx-react-lite'
import { styles } from './account-ledger.styles'
import { View, Text, FlatList } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'

const ITEM_HEIGHT = 149

export const AccountLedger: FunctionComponent = observer(() => {
  const rootStore = useStores()
  const { withdrawableDeposit } = rootStore.LockedAmountStore

  const renderItem = useCallback(({ item, index }) => {
    return <AccountLedgerItem {...item}/>
  }, [])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.ScreenContainer}>
      {withdrawableDeposit.length === 0 ? (
        <View style={[styles.FullFlex, styles.Center]}>
          <Text style={styles.NoDataText}>No Data Available</Text>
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

const AccountLedgerItem = (props) => {
  return (
    <CardView style={styles.Conatiner}>
      <View style={styles.ItemHeader}>
        <Text style={styles.HeaderLeftText}>{`${props.transactionType}: ₹${convertNumberToCommasKLC(props.transactionAmount, false, true)}`}</Text>
        <Text style={styles.HeaderRightText}>{props.date}</Text>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.ItemBodyFieldsContainer}>
          <Field name={'Total deposits:'} value={props.totalDeposits}/>
          <Field name={'Total withdrawals:'} value={props.totalWithdrawals}/>
          <Field name={'Taxable withdrawals:'} value={props.totalTaxableWithdrawals}/>
        </View>
        <View style={styles.ItemBodyFieldsContainer}>
          <Field name={'Eligible without tax:'} value={props.withDrawableAmountWothoutTax}/>
          <Field name={'Tax exemption left:'} value={props.taxExemption}/>
          <Field name={'Total eligible without tax:'} value={props.totalEligibleAmountWithoutTax}/>
        </View>
      </View>
    </CardView>
  )
}

interface FieldProps {
  name: string
  value: number
}

const Field = (props: FieldProps) => {
  const { name = '', value = 0 } = props
  return (
    <View style={styles.FieldContainer}>
      <Text numberOfLines={1} style={styles.FieldName}>{name} </Text>
      <Text numberOfLines={1} style={styles.FieldValue}>₹{convertNumberToCommasKLC(value, false, true)}</Text>
    </View>
  )
}
