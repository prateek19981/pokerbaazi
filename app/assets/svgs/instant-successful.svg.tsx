import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  Rect,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={159}
    height={21}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="M31.97 1.878A4 4 0 0 1 35.36 0h119.41c1.519 0 2.484 1.627 1.754 2.96l-8.736 15.96A3.999 3.999 0 0 1 144.28 21H23.611c-1.571 0-2.529-1.73-1.695-3.061L31.97 1.878Z"
    />
    <Rect
      width={10.875}
      height={2.429}
      x={16.398}
      y={2}
      fill="#FEC70D"
      rx={1.214}
    />
    <Rect width={2.039} height={2.429} x={13} y={2} fill="#FFE488" rx={1.02} />
    <Rect
      width={2.719}
      height={2.429}
      x={21.953}
      y={7}
      fill="#FEC70D"
      rx={1.214}
    />
    <Rect width={14.273} height={2.429} x={7} y={7} fill="#FFE488" rx={1.214} />
    <Rect
      width={8.156}
      height={2.429}
      x={13.117}
      y={12}
      fill="#FEC70D"
      rx={1.214}
    />
    <Rect
      width={3.398}
      height={2.429}
      x={14.953}
      y={17}
      fill="#FEC70D"
      rx={1.214}
    />
    <Rect width={6.117} height={2.429} x={6} y={12} fill="#FFE488" rx={1.214} />
    <Rect width={13.594} height={2.429} y={17} fill="#FFE488" rx={1.214} />
    <Defs>
      <LinearGradient
        id="a"
        x1={33.623}
        x2={155.219}
        y1={21}
        y2={4.778}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FDC70C" />
        <Stop offset={1} stopColor="#FBBF13" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
