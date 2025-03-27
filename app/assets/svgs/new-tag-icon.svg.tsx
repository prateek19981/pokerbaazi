import * as React from "react"
import Svg, {
  SvgProps,
  Rect,
  Path,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={33}
    height={15}
    fill="none"
    {...props}
  >
    <Rect width={32} height={15} x={0.879} fill="url(#a)" rx={4} />
    <Path
      fill="#fff"
      d="M11.829 11h-1.89l-2.2-5.49c.06.473.107.92.14 1.34.04.413.06.9.06 1.46V11h-1.33V4.08h1.85l2.24 5.5c-.133-.893-.2-1.713-.2-2.46V4.08h1.33V11Zm5.59-6.92-.16 1.07h-2.5v1.8h2.18v1.06h-2.18v1.91h2.68V11h-4.15V4.08h4.13Zm8.703 0L24.912 11h-1.91l-.96-5.41-1.01 5.41h-1.86l-1.2-6.92h1.47l.79 5.78 1.05-5.78h1.55l1.01 5.78.89-5.78h1.39Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={0.379}
        x2={32.879}
        y1={0.5}
        y2={15}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#4AA4F8" />
        <Stop offset={1} stopColor="#2E669B" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
