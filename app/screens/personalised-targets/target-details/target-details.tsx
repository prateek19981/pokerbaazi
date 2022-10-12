import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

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
  const { targetId = 0 } = props.route?.params || {}

  const store = useStores()

  const { targetDetails } = store.PersonalisedTargetStore

  const [isLoading, setLoading] = useState(true)

  const getTargetDetailsData = async () => {
    setLoading(true)
    await store.PersonalisedTargetStore.fetchTargetDetails(targetId)
    setLoading(false)
  }

  useEffect(() => {
    getTargetDetailsData()
  }, [targetId])

  useEffect(() => {
    return () => {
      store.PersonalisedTargetStore.resetTargetDetails()
    }
  }, [])

  const NoTargetDetailsView = useCallback(() => {
    if (isLoading) {
      return null
    }
    return (
      <GenericErrorLottie
        detail={translate(`personalisedTarget.targetIsNoMoreAvailable`)}
        lottieSource={images.image_no_results}
        isImage={true}
        isLottie={false}
      />
    )
  }, [isLoading])

  return (
    <CustomImageBackground source={images.target_details_bg} style={styles.ImageBackground}>
      <ScreenHeader containerStyle={styles.Header} title={'Target Details'} />
       {targetDetails ? (
        <>{targetDetails.isExpired ? <ExpiredTargetDetails targetId={targetId} /> : <ActiveTargetDetails targetId={targetId} />}</>
       ) : <NoTargetDetailsView/>}
      {isLoading ? <LoadProgress visible={true} absoluteCenter={true} /> : null}
    </CustomImageBackground>
  )
})
