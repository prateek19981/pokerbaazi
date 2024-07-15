import React from 'react'
import { View } from 'react-native'
import { styles } from './basic-play.styles'
import { CustomFastText, CustomImage } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { ScrollView } from 'react-native-gesture-handler'

export const BasicPlay = () => {
  const store = useStores()
  const { basicPlay } = store.AppStaticConfigStore.ofcGameConfig?.ofcRules || {}
  const { points, data } = basicPlay

  const renderRow = (rowData, showBottomBorder = true) => {
    return rowData.map((row, key) => (
      <React.Fragment key={`${row.pair}-${key}`}>
        <View style={styles.Points}>
          <CustomFastText style={styles.PairText}>{row.pair}</CustomFastText>
          <CustomFastText style={styles.PointText}>{row.point}</CustomFastText>
        </View>
        {showBottomBorder && <View style={styles.Divider}></View>}
      </React.Fragment>
    ))
  }
  return (
    <ScrollView contentContainerStyle={styles.ContentContainer}>
      <CustomFastText style={styles.PointsText}>{translate('ofc.points')}</CustomFastText>
      <View style={styles.PointsContainer}>
        <View style={styles.LeftContainer}>
          <CustomFastText style={styles.RowTitle}>{translate('ofc.topRow')}</CustomFastText>
          <View style={styles.Rows}>
            <View style={styles.Flex}>{renderRow(points.topRow.row1)}</View>
            <View style={styles.Flex}>{renderRow(points.topRow.row2)}</View>
          </View>
        </View>
        <View style={styles.RightContainer}>
          <View style={styles.MiddleRow}>
            <CustomFastText style={styles.RowTitle}>{translate('ofc.middleRow')}</CustomFastText>
            {renderRow(points.middleRow, true)}
          </View>
          <View style={styles.BottomRow}>
            <CustomFastText style={styles.RowTitle}>{translate('ofc.bottomRow')}</CustomFastText>
            {renderRow(points.bottomRow, true)}
          </View>
        </View>
      </View>
      <View style={styles.Card}>
        {data.map(dataContent => {
          const { title, description, imageUri } = dataContent
          return (
            <View style={styles.Container} key={title}>
              <CustomFastText style={styles.Title}>{title}</CustomFastText>
              <CustomFastText style={styles.Description}>{description}</CustomFastText>
              {imageUri ? <CustomImage style={styles.DescriptiveImg} source={{ uri: imageUri }} contentFit={'contain'} /> : null}
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}
