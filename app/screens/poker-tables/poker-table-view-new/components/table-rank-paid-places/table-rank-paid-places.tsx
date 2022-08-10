import { TextInput, View } from 'react-native'
import React, { forwardRef, Ref, useImperativeHandle, useRef, useEffect } from 'react'
import { styles } from './table-rank-paid-places.styles'
import { CustomImageBackground } from '@components'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { images } from '@utils'
import { TableRankAndPaidPlacesProps, TableRankAndPaidPlacesRef } from './table-rank-paid-places.props'

export const TableRankAndPaidPlaces: React.FunctionComponent<any> = forwardRef((
  props: TableRankAndPaidPlacesProps,
  ref: Ref<TableRankAndPaidPlacesRef>,
) => {
  const rankRef = useRef(null)
  const rankTextRef = useRef<TextInput>(null)
  const rankValueRef = useRef<TextInput>(null)
  const paidPlacesRef = useRef<TextInput>(null)
  const promotionNameRef = useRef<TextInput>(null)

  useEffect(() => {
    rankRef.current?.setNativeProps({ display: 'none' })
  }, [])

  const setLeaderboardData = useRef((leaderboardData) => {
    const { userRank, paidPlaces, promotionName, userSeated } = leaderboardData
    if (userRank && userSeated) {
      rankTextRef.current?.setNativeProps({ text: `Rank` })
      rankValueRef.current?.setNativeProps({ text: `${userRank}` })
      promotionNameRef.current?.setNativeProps({ text: `${promotionName.toUpperCase() || ''}` })
      rankRef.current?.setNativeProps({ display: 'flex' })
    } else {
      rankRef.current?.setNativeProps({ display: 'none' })
    }
    if (paidPlaces) {
      paidPlacesRef.current?.setNativeProps({ text: ` | ${paidPlaces} Paid` })
    } else {
      paidPlacesRef.current?.setNativeProps({ display: 'none' })
    }
  }).current

  useImperativeHandle(ref, () => ({ setLeaderboardData }))

  return (
    <View style={styles.Center} ref={rankRef}>
      <CustomImageBackground style={styles.CashRoyaleBackground} source={images['image_promotion_type_background']}>
        <TextInput ref={promotionNameRef} style={styles.promotionName} />
      </CustomImageBackground>
      <View style={styles.RankAndTotalPaid}>
        <TextInput ref={rankTextRef} style={styles.RankAndTotalPaidText} />
        <CustomFastImage style={styles.RankIcon} source={images['show_rank']} resizeMode={'contain'} />
        <TextInput ref={rankValueRef} style={styles.Rank} />
        <TextInput ref={paidPlacesRef} style={styles.RankAndTotalPaidText} />
      </View>
    </View>
  )
})
