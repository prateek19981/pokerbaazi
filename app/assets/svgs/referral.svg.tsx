import * as React from "react"
import Svg, { SvgProps, Path, Rect } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={33}
    fill="none"
    {...props}
  >
    <Path
      fill="#041B67"
      d="M1 12.788H.5a.5.5 0 0 0 .375.484L1 12.788Zm0 7.748-.125-.485a.5.5 0 0 0-.375.485H1Zm.5-11.874a1.5 1.5 0 0 1 1.5-1.5v-1a2.5 2.5 0 0 0-2.5 2.5h1Zm0 4.126V8.662h-1v4.126h1Zm-.625.484a3.502 3.502 0 0 1 2.625 3.39h1a4.502 4.502 0 0 0-3.375-4.359l-.25.969Zm2.625 3.39a3.502 3.502 0 0 1-2.625 3.39l.25.968A4.502 4.502 0 0 0 4.5 16.662h-1Zm-2 8v-4.126h-1v4.126h1Zm1.5 1.5a1.5 1.5 0 0 1-1.5-1.5h-1a2.5 2.5 0 0 0 2.5 2.5v-1Zm26 0H3v1h26v-1Zm1.5-1.5a1.5 1.5 0 0 1-1.5 1.5v1a2.5 2.5 0 0 0 2.5-2.5h-1Zm0-16v16h1v-16h-1Zm-1.5-1.5a1.5 1.5 0 0 1 1.5 1.5h1a2.5 2.5 0 0 0-2.5-2.5v1Zm-26 0h26v-1H3v1Z"
    />
    <Path d="M7 12.662h6.095M7 14.947h6.095M11.19 12.662c.762 1.65.991 4.876-4.19 4.571l3.429 3.429M17 18.162h8M17 20.662h5" />
    <Rect width={8} height={3} x={17} y={12.662} rx={0.5} />
    <Path d="M28 6.662v20M13 29.662h14M5 3.662h14" />
  </Svg>
)
export default SvgComponent
