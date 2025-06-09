import { JSX, useCallback, useEffect, useState } from 'react'
import { useTheme } from '@theme'
import { Logger } from '@services'
import { useStores } from '@models'
import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
import { makeStyles } from './my-ticket-tourney-list.styles'
import { CustomView, ScreenHeader, TourneyList } from '@components'

interface MyTicketTourneyListProps {
  route: {
    params: {
      ticketAmount: number
    }
  }
}

export const MyTicketTourneyList = ({ route }: MyTicketTourneyListProps): JSX.Element => {
  const store = useStores()
  const { params } = route || {}
  const [data, setData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const updateListData = useCallback(async (): Promise<void> => {
    setIsLoading(true)
    try {
      const ticketTourneyList = await store.UserTicketsV2Store.getOtherTourneyList(params?.ticketAmount)
      if (Object.keys(ticketTourneyList)?.length) {
        setData(Object.values(ticketTourneyList)?.flat())
      } else {
        setData([])
      }
    } catch (error) {
      Logger.error(`Other tourney error: ${JSON.stringify({ error })}`, error)
    } finally {
      setIsLoading(false)
    }
  }, [params?.ticketAmount])

  useEffect(() => {
    updateListData()
  }, [])

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomView style={styles.ListWrapper}>
      <ScreenHeader title={'Tournaments'} titleStyle={styles.ScreenHeader} />
      <TourneyList
        tourneyList={data}
        onRefresh={updateListData}
        isRefreshing={isLoading}
        isPlaceholderVisible={isLoading}
        listType={GAME_LIST_TYPE.TICKET_OTHER_TOURNEY}
        banners={[]}
        registeredTourneyList={[]}
        lobbyType={LOBBY_TYPE.TOURNEY}
        isSearchFilterEnabled={false}
        isNewListing={true}
        tabFocused={true}
        isTicketOtherList={true}
      />

    </CustomView>
  )
}
