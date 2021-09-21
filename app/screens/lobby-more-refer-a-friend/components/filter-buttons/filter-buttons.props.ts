export interface FilterButtonsProps {
  filters?: Array<string>
  onPress: (checked: boolean, index: number)=> void
  filterApplied: {label?: string, key?: string}
}
