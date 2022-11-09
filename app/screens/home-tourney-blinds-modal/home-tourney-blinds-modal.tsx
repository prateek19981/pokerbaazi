import React, { FunctionComponent } from 'react'
import { FlatList, View } from 'react-native'

import { convertNumberToCommasKLC, Device } from '@utils'
import { CustomSafeAreaView, CustomText, ScreenHeader } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './home-tourney-blinds-modal.styles'

export interface MainTourneyBlindsModalProps {
  route?: {
    params?: {
      stakeDetails: any
    }
  }
}

const TableHeader = (props: any) => {
  const { styles } = props
  return (
    <View style={styles.HeaderBlind}>
      <View style={styles.Column}>
        <CustomText style={styles.Minion}> Level</CustomText>
      </View>
      <View style={styles.Column}>
        <CustomText style={styles.Minion}> Blinds </CustomText>
      </View>
      <View style={styles.Column}>
        <CustomText style={styles.Minion}> Ante</CustomText>
      </View>
      <View style={styles.Column}>
        <CustomText style={styles.Minion}> Blinds Up</CustomText>
      </View>
    </View>
  )
}

export const HomeTourneyBlindsModal: FunctionComponent<MainTourneyBlindsModalProps> = (props) => {
  const { stakeDetails = [] } = props.route?.params || null

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderItem = ({ item }) => (
    <View style={styles.TableItemContainer}>
      <View style={styles.Column}>
        <CustomText style={styles.Paragraph}> {item.level}</CustomText>
      </View>
      <View style={styles.Column}>
        <CustomText style={styles.Paragraph}>
          {convertNumberToCommasKLC(item.smallBlind, true, false, true)} / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
        </CustomText>
      </View>
      <View style={styles.Column}>
        <CustomText style={styles.Paragraph}> {convertNumberToCommasKLC(item.ante, true, false, true)}</CustomText>
      </View>
      <View style={styles.Column}>
        <CustomText style={styles.Paragraph}> {item.levelPeriod}m</CustomText>
      </View>
    </View>
  )

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader
        title={'Blind Structure'}
        isModal={true}
      />
       <View style={styles.ModalContainer}>
        <FlatList
          data={stakeDetails}
          bounces={true}
          style={styles.FlatListStyle}
          scrollEnabled={true}
          overScrollMode={'always'}
          renderItem={renderItem}
          stickyHeaderIndices={[0]}
          keyExtractor={(item, index) => `blind-${index}`}
          ListHeaderComponent={<TableHeader styles={styles}/>}
          ListEmptyComponent={() => (<View style={styles.Empty}><CustomText>Blind Structure Not Found</CustomText></View>)}
        />
       </View>
    </CustomSafeAreaView>
  )
}
