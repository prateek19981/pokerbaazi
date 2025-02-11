import React, { useEffect, useState } from 'react'

import { CustomFlashList, CustomImage, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useTheme } from '@theme'

import { getImage } from '@assets'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { makeStyles } from './aic-discounted-tickets.styles'
import { DiscountTicketItem } from './components/discount-ticket-item'

interface AicDiscountedTicketsResponse {
  tournamentName: string
  tournamentStartTimestamp: string
  gtdAmount: number
  firstRankPrizeAmount: number
  totalBuyin: number
  totalDiscountedBuyin: number
  serverUrl: string
  serverId: number
  tournamentId: number
  isPrizeTicket: boolean
  prizeTicketCount: number
}[]

export const AICDiscountedTickets: React.FunctionComponent = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { getAicDiscountedTickets } = store.AICStore

  const [isLoading, setIsLoading] = useState(true)
  const [list, setList] = useState<AicDiscountedTicketsResponse>([])

  useEffect(() => {
    (async() => {
      setIsLoading(true)
      const result = await getAicDiscountedTickets()
      result?.list && setList(result?.list)
      setIsLoading(false)
    })()
  }, [])

  const renderTicketItem = ({ item }) => (
    <DiscountTicketItem data={item} />
  )

  return (
    <CustomView style={styles.Container}>
      <CustomView>
        <CustomImage source={getImage('image_aic_header_bg')} style={styles.HeaderBg} resizeMode={'stretch'} />
        <ScreenHeader title='Discounted Tournaments' containerStyle={styles.HeaderStyle} />
      </CustomView>
      {isLoading ?
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
        : <CustomFlashList
          data={list}
          renderItem={(item) => renderTicketItem(item)}
          contentContainerStyle={styles.ListContentContainer}
          containerStyle={styles.ListContainer}
        />
      }
    </CustomView>
  )
})
