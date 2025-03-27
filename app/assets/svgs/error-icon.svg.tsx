import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Rect
      width={32}
      height={32}
      fill="#fff"
      rx={8}
      transform="matrix(-1 0 0 1 32 0)"
    />
    <Path fill="#D53649" d="M8 16a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z" />
    <Path
      fill="#fff"
      d="M16.32 16.96h-.64a.64.64 0 0 1-.64-.64V12.8a.64.64 0 0 1 .64-.64h.64a.64.64 0 0 1 .64.64v3.52a.64.64 0 0 1-.64.64Zm-1.28 1.92a.96.96 0 1 1 1.92 0 .96.96 0 0 1-1.92 0Z"
    />
  </Svg>
)
export default SvgComponent
