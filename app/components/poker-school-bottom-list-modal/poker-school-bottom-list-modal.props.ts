
export interface PokerSchoolBottomListProps {
  list: any
  visible: boolean
  onHideModal: () => void
  nextScreen: (item, itemType) => void
  style?: any
  courseName: string
  currentSelectedCard: string
}
