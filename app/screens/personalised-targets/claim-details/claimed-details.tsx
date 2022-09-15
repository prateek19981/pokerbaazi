import React, { FunctionComponent, useEffect } from 'react'
import { FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { images } from '@utils'
import { makeStyles } from './claimed-details.styles'
import { translate } from '@translate'
import { DetailItem } from './components/details-item.tsx'

interface ClaimDetailsProps
 {
   route: {
     params: {
       targetId: number
      }
    }
 }

export const ClaimDetails: FunctionComponent<ClaimDetailsProps> = observer((props) => {
  const store = useStores()
  const { claimDetails, isLoadingClaimDetails } = store.PersonalisedTargetStore
  const { colors, isDark } = useTheme()
  const { targetId = 0 } = props.route.params
  const styles = makeStyles(colors, isDark)
  
  useEffect(() => {
    if(targetId){
      store.PersonalisedTargetStore.fetchClaimDetails(targetId)
    }
  }, [targetId])

  const renderItem = ({ item, index }) => {
    const isEnd = index === claimDetails.length - 1
    return (
      <DetailItem {...item} index={index} isEnd={isEnd} />
    )
  }

  const error = () => {
    return <View style={styles.ErrorContainer}>
      <CustomImage resizeMode={'contain'} style={styles.LottieView} source={images['no_claimed_details']} />
      <Text style={styles.ErrorDetail}>{translate(`emptyStateMessages.noClaimedTitle`)}</Text>
      <Text style={styles.ErrorInfo}>{translate(`emptyStateMessages.noClaimedDetails`)}</Text>
    </View>
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        containerStyle={styles.HeaderContainer}
        title={'Claimed Details'}
        titleColor={colors.headerTitleColor}
      />
      <View style={styles.InnerContainer}>
      {
        isLoadingClaimDetails
          ? <LoadProgress visible={true} /> : (
          <>
          {
            claimDetails && claimDetails.length > 0 ? (
              <FlatList
                keyExtractor={(item, index) => `${item.targetName}${index}`}
                data={claimDetails}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
              />
            ) : error()
          }
          </>
          )
        }
        </View>
    </View>
  )
})
