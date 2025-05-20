import { CustomText, CustomView } from '@components'
import { PSL_WIDGET_STATE, useStores } from '@models'
import { useFocusEffect } from '@react-navigation/core'
import { RootNavigation } from '@utils'
import { observer } from 'mobx-react-lite'
import { FC, useCallback, useEffect, useRef } from 'react'
import { View, ViewStyle } from 'react-native'
import { GenericLeaderboardUpdateModal } from '../generic-leaderboard-update-modal/generic-leaderboard-update-modal'
import { PSLEligibiltyWidget } from '../psl-eligibility-widget/psl-eligibility-widget-item'
import { PSLKycCard } from '../psl-kyc-widget/psl-kyc-widget-item'
import { PSLAuctionLiveWidget } from '../psl-live-auction-widget/psl-live-auction-widget'
import { PSLPreTicketIssueWidget } from '../psl-pre-ticket-issue/psl-pre-ticket-issue-widget'
import { PSLQualifierWidget } from '../psl-qualifier-widget/psl-qualifier-widget'
import { PSLTicketCaroausel } from '../psl-ticket-caraousel/psl-ticket-caraousel-item'
import { styles } from './psl-widget-item.styles'

interface IPSLWidget {
  isPSLHome?: boolean
  containerStyle?: ViewStyle
}
const WIDGET_EXCLUSIVE_STATES = [PSL_WIDGET_STATE.KYC, PSL_WIDGET_STATE.ELIGIBILITY, PSL_WIDGET_STATE.CLAIM_TICKET]

const usePSLRankUpdateModal = (): void => {
  const store = useStores()
  const { personalInformation } = store.UserStore
  const { avatarId, userNickname } = store.AuthStore

  const onLeaderboardPress = useRef((): void => {
    RootNavigation.navigate('PSLLeaderBoard')
  }).current

  const showModal = useCallback(async (): Promise<void> => {
    const pslLeaderboardConfig = await store.PSLStore.showPSLRankUpdateModal()
    if (pslLeaderboardConfig) {
      store.ToasterStore.showBottomSheetDialog({
        id: 'PSLRankUpdateModal',
        children: (
          <GenericLeaderboardUpdateModal
            bgImage="psl_qualifier_bg"
            user={{
              avatarImage: avatarId ?? 1,
              location: personalInformation?.userState,
              userName: userNickname
            }}
            onPress={onLeaderboardPress}
            hideModal={() => store.ToasterStore.removeBottomSheetDialog('PSLRankUpdateModal')}
            {...pslLeaderboardConfig}
          />
        ),
        handleComponent: null,
        backgroundStyle: { backgroundColor: 'transparent' },
        snapPoints: [500]
      })
    }
  }, [userNickname, avatarId, personalInformation])

  useFocusEffect(useCallback(() => showModal, [showModal]))
}

export const PSLWidget: FC<IPSLWidget> = observer((props) => {
  const store = useStores()
  usePSLRankUpdateModal()
  const PSLStore = store?.PSLStore ?? {}

  useEffect(() => {
    PSLStore.getPSLData()
  }, [])

  const viewRef = useRef<View>(null)
  const { isPSLHome, containerStyle } = props

  const renderWidget = useCallback(() => {
    if (isPSLHome && WIDGET_EXCLUSIVE_STATES.includes(PSLStore.widgetState)) {
      return <></>
    }
    switch (PSLStore.widgetState) {
      case PSL_WIDGET_STATE.KYC:
        return <PSLKycCard />
      case PSL_WIDGET_STATE.ELIGIBILITY:
        return <PSLEligibiltyWidget />
      case PSL_WIDGET_STATE.PRE_TICKET_ISSUE:
        return <PSLPreTicketIssueWidget />
      case PSL_WIDGET_STATE.CLAIM_TICKET:
        return <PSLTicketCaroausel />
      case PSL_WIDGET_STATE.QUALIFIER:
      case PSL_WIDGET_STATE.POST_QUALIFIER:
        return <PSLQualifierWidget isPSLHome={isPSLHome} />
      case PSL_WIDGET_STATE.WATCH_AUCTION:
        return <PSLAuctionLiveWidget />
      default:
        return <></>
    }
  }, [PSLStore.widgetState, isPSLHome])

  const onLayout = useCallback((): void => {
    // Have to use "measure" because of its container being a Reanimated Flatlist nativeEvent thus layout.y is provding incorrect values.
    if (!isPSLHome) {
      viewRef.current?.measure((_: number, __: number, width: number, height: number, x: number, y: number) => {
        PSLStore.setHomePSLWidgetLayout({ x, y, width, height })
      })
    }
  }, [isPSLHome])

  if (PSLStore.widgetState === PSL_WIDGET_STATE.NONE) return <></>

  return (
    <CustomView style={containerStyle}>
      { isPSLHome ? null : <CustomText style={styles.Heading}>Poker Sports League</CustomText>}
      <CustomView onLayout={onLayout} ref={viewRef} style={styles.ItemContainer}>
        {renderWidget()}
      </CustomView>
    </CustomView>
  )
})
