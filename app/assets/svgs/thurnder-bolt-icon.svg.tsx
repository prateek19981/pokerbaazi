import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={29}
    fill="none"
    {...props}
  >
    <Path
      fill="#FA0"
      d="M23.594 0H9.677L1.483 12.36h5.493L.156 28.291 22.952 7.782h-5.585L23.594 0Z"
    />
    <Path
      fill="#FFBC00"
      d="M23.594 0 12.607 8.286 1.483 12.36h8.972L.155 28.291 22.953 7.782h-5.585L23.594 0Z"
    />
    <Path
      fill="#FFF200"
      d="M17.551 0H9.677L1.483 12.36H13.98L.155 28.291 22.953 7.782H10.73L17.551 0Z"
    />
    <Path
      fill="#FFDA00"
      d="m17.551 0-6.18 1.099L1.483 12.36H13.98L.155 28.291 22.953 7.782 8.99 10.025 17.55 0Z"
    />
  </Svg>
)
export default SvgComponent
