import { NoteData } from '../../poker-modal-user-info.props'

export interface PlayerNotesEditProps {
  noteData: NoteData
  onCancelPress: () => void
  onSavePress: (value: string) => void
  username: string
}
