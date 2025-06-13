import { CustomText, CustomView } from '@components'
import { PSL_WIDGET_STATE, useStores } from '@models'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useCallback, useEffect, useRef } from 'react'
import { findNodeHandle, View, ViewStyle } from 'react-native'
import { GenericLeaderboardUpdateModal } from '../generic-leaderboard-update-modal/generic-leaderboard-update-modal'
import { PSLKycCard, PSLTicketCaroausel, PSLQualifierWidget, PSLAuctionLiveWidget } from './molecules'
import { styles } from './psl-widget.styles'

interface IPSLWidget {
  isPSLHome?: boolean
  containerStyle?: ViewStyle
}
const WIDGET_EXCLUSIVE_STATES = [PSL_WIDGET_STATE.KYC, PSL_WIDGET_STATE.ELIGIBILITY, PSL_WIDGET_STATE.CLAIM_TICKET]

const PSLWidgetItem: FC<IPSLWidget> = observer((props) => {
  const store = useStores()
  const { personalInformation } = store.UserStore ?? {}
  const { avatarId, userNickname } = store.AuthStore ?? {}
  const PSLStore = store.PSLStore ?? {}
  const initFetch = PSLStore?.pslInitDataFetch

  const onLeaderboardPress = useRef((): void => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, store.AuthStore, {
      button_name: 'bottomsheet_leaderboard_click'
    })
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

  useEffect(() => {
    if (initFetch) {
      showModal()
    }
  }, [showModal, initFetch])

  const viewRef = useRef<View>(null)
  const { isPSLHome, containerStyle } = props

  const renderWidget = useCallback(() => {
    if (isPSLHome && WIDGET_EXCLUSIVE_STATES.includes(PSLStore.widgetState)) {
      return <></>
    }
    switch (PSLStore.widgetState) {
      case PSL_WIDGET_STATE.KYC:
        return <PSLKycCard />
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
    if (!isPSLHome && store.PSLStore.homeScreenRef?.current) {
      const homeScrollHandle = findNodeHandle(store.PSLStore.homeScreenRef?.current)
      if (homeScrollHandle) {
        viewRef.current?.measureLayout?.(homeScrollHandle, (x: number, y: number, width: number, height: number) => {
          PSLStore.setHomePSLWidgetLayout({ x, y, width, height })
        })
      }
    }
  }, [isPSLHome, store.PSLStore.homeScreenRef])

  if (PSLStore.widgetState === PSL_WIDGET_STATE.NONE) return <></>

  return (
    <CustomView ref={viewRef} onLayout={onLayout} style={containerStyle}>
      { isPSLHome ? null : <CustomText style={styles.Heading}>Poker Sports League</CustomText>}
      <CustomView style={styles.ItemContainer}>
        {renderWidget()}
      </CustomView>
    </CustomView>
  )
})

export const PSLWidget: FC<IPSLWidget> = observer((props) => {
  const store = useStores()
  const isWidgetActive = store.PSLStore?.widgetState !== PSL_WIDGET_STATE.NONE
  const isPSLEnabled = store.AppStaticConfigStore.pslConfig?.isEnabled

  useEffect(() => {
    if (isPSLEnabled) {
      store.PSLStore.getPSLData()
    }
  }, [isPSLEnabled])

  if (isPSLEnabled && isWidgetActive) {
    return <PSLWidgetItem {...props}/>
  } else {
    return <></>
  }
})
