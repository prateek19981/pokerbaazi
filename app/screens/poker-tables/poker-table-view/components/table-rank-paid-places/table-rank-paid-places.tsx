import { View } from 'react-native'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useEffect } from 'react'
import { styles } from './table-rank-paid-places.styles'
import { CustomImage, CustomImageBackground, CustomTextInput } from '@components'
import { images } from '@utils'
import { TableRankAndPaidPlacesProps, TableRankAndPaidPlacesRef } from './table-rank-paid-places.props'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export const TableRankAndPaidPlaces: React.FunctionComponent<any> = observer(forwardRef((
  props: TableRankAndPaidPlacesProps,
  ref: Ref<TableRankAndPaidPlacesRef>,
) => {
  const store = useStores()
  const rankRef = useRef(null)
  const rankTextRef = useRef(null)
  const rankValueRef = useRef(null)
  const paidPlacesRef = useRef(null)
  const promotionNameRef = useRef(null)
  const table = store.PokerTables.activeTable

  useEffect(() => {
    rankRef.current.setNativeProps({ display: 'none' })
  }, [])

  const showLeaderboardData = useRef(() => {
    const { userRank, paidPlaces, promotionName } = table.leaderboardData || {}
    if (userRank && table.userSeated) {
      rankTextRef.current.setNativeProps({ text: `Rank` })
      rankValueRef.current.setNativeProps({ text: `${userRank}` })
      promotionNameRef.current.setNativeProps({ text: `${promotionName?.toUpperCase() || ''}` })
      rankRef.current.setNativeProps({ display: 'flex' })
    } else {
      rankRef.current.setNativeProps({ display: 'none' })
    }
    if (paidPlaces) {
      paidPlacesRef.current.setNativeProps({ display: 'flex' })
      paidPlacesRef.current.setNativeProps({ text: ` | ${paidPlaces} Paid` })
    } else {
      paidPlacesRef.current.setNativeProps({ display: 'none' })
    }
  }).current

  useImperativeHandle(ref, () => ({ showLeaderboardData }))

  return (
    <View style={styles.Center} ref={rankRef}>
      <View style={styles.CashRoyaleBackground}>
        <CustomTextInput ref={promotionNameRef} style={styles.promotionName} editable={false} underlineColorAndroid={null} />
      </View>
      <View style={styles.RankAndTotalPaid}>
        <CustomTextInput ref={rankTextRef} style={styles.RankAndTotalPaidText} editable={false} underlineColorAndroid={null} />
        <CustomImage style={styles.RankIcon} source={images['show_rank']} resizeMode={'contain'} />
        <CustomTextInput ref={rankValueRef} style={styles.Rank} editable={false} underlineColorAndroid={null} />
        <CustomTextInput ref={paidPlacesRef} style={styles.RankAndTotalPaidText} editable={false} underlineColorAndroid={null} />
      </View>
    </View>
  )
}))
