import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={48}
    fill="none"
    {...props}
  >
    <Path
      fill="#88DF8E"
      stroke="#000"
      strokeLinejoin="round"
      d="M14 27.6v-4l9.996 5L34 23.6v4l-10.004 5.24L14 27.6Z"
    />
    <Path
      fill="#88DF8E"
      stroke="#000"
      strokeLinejoin="round"
      d="M14 34.6v-4l9.996 5L34 30.6v4l-10.004 5.24L14 34.6Z"
    />
    <Path
      fill="#FFC144"
      stroke="#000"
      d="M23.757 8.57a.4.4 0 0 1 .686 0l2.532 4.207a.4.4 0 0 0 .253.184l4.784 1.108a.4.4 0 0 1 .212.652l-3.22 3.709a.4.4 0 0 0-.096.296l.425 4.893a.4.4 0 0 1-.555.403l-4.522-1.916a.4.4 0 0 0-.312 0l-4.522 1.916a.4.4 0 0 1-.555-.403l.425-4.893a.4.4 0 0 0-.096-.296l-3.22-3.71a.4.4 0 0 1 .212-.651l4.785-1.108a.4.4 0 0 0 .252-.184l2.532-4.208Z"
    />
  </Svg>
)
export default SvgComponent
