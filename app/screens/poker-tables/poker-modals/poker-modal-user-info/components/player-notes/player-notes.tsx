import React, { memo, useMemo } from 'react'
import { EMPTY_NOTES_PLACEHOLDER, NoteColorTags, NoteData } from '../../poker-modal-user-info.props'
import { styles } from './player-notes.styles'
import { ScrollView, View } from 'react-native'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '@components'
import { translate } from '@translate'
import { images } from '@utils'

interface PlayerNotesProps {
  onColorTagPress: FunctionType
  editPlayerNotes: FunctionType
  noteData: NoteData
}

export const PlayerNotes = memo((props: PlayerNotesProps) => {

  const {
    noteData,
    onColorTagPress,
    editPlayerNotes,
  } = props

  const ColorTags = useMemo(() => (
    <View style={styles.ColorContainer}>
      {
        NoteColorTags.map((colour, index) => (
          <CustomTouchableOpacity
            key={colour}
            onPress={() => onColorTagPress(index)}
            activeOpacity={1}
            style={index === 0 ? {} : [styles.ColorTag, { backgroundColor: colour }]}
          >
            {index === 0
              ? <CustomImage source={images['image_no_color']} style={styles.NoColorImage} />
              : noteData?.activeColorIndex === index
                ? <CustomImage
                    source={images['image_color_tick_game_table']}
                    style={styles.ColorTickImage}
                  />
                : null
            }
          </CustomTouchableOpacity>
        ))
      }
    </View>
  ), [noteData])

  return (
    <View style={styles.NotesContainer}>
      <ScrollView style={styles.NotesInput} showsVerticalScrollIndicator={false}>
        <CustomTouchableOpacity onPress={editPlayerNotes}>
          <CustomFastText style={[styles.NotesPlaceholder, !noteData?.note && styles.NotesPlaceholderEmpty]} numberOfLines={6} ellipsizeMode={'tail'}>{noteData?.note || EMPTY_NOTES_PLACEHOLDER}</CustomFastText>
        </CustomTouchableOpacity>
      </ScrollView>
      {ColorTags}
      <CustomFastText style={styles.StaticText}>{translate('pokerTable.colorTagPlayer')}</CustomFastText>
    </View>
  )
})
