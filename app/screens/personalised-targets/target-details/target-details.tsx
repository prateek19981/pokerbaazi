import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, LoadProgress, ScreenHeader } from '@components'
import { images } from '@utils'
import { useStores } from '@models'

import { styles } from './target-details.styles'
import { ExpiredTargetDetails } from '../expired-targets'
import { ActiveTargetDetails } from './active-target-details'

export enum MILESTONE_STATUS {
  COMPLETED = 'completed',
  IN_PROGRESS = 'inProgress',
  NOT_STARTED = 'notStarted',
}

type TargetDetailsProps = {
  route: { params: { targetId: number | string } }
}

export const TargetDetails = observer((props: TargetDetailsProps) => {
  const { targetId = 0 } = props?.route?.params

  const store = useStores()

  const { targetDetails = {}, isLoadingTargetDetails } = store.PersonalisedTargetStore
  const { isExpired = false } = targetDetails

  useEffect(() => {
    if (targetId) {
      store.PersonalisedTargetStore.fetchTargetDetails(targetId)
    }
  }, [targetId])

  useEffect(() => {
    return () => {
      store.PersonalisedTargetStore.resetTargetDetails()
    }
  }, [])

  return (
    <CustomImageBackground source={images.target_details_bg} style={styles.ImageBackground}>
      <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
      {
        isLoadingTargetDetails ?
          <LoadProgress visible={true} />
          :
          isExpired ?
            <ExpiredTargetDetails targetId={targetId} />
            :
            <ActiveTargetDetails targetId={targetId} />
      }
    </CustomImageBackground>
  )
})
