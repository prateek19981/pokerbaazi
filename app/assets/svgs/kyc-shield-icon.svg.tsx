import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  G,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={48}
    height={48}
    fill="none"
    {...props}
  >
    <Path
      fill="url(#a)"
      d="M24.576 6s-4.82 5.3-16.58 5.3v9.86c0 7.78 4.3 15.06 11.36 18.64 1.52.78 3.26 1.52 5.2 2.2 1.96-.68 3.68-1.44 5.2-2.2 7.08-3.58 11.36-10.86 11.36-18.64v-9.84c-11.72 0-16.54-5.32-16.54-5.32Z"
    />
    <G filter="url(#b)">
      <Path
        fill="url(#c)"
        d="M24.571 10.348s-3.655 4.02-12.575 4.02v7.477c0 5.901 3.261 11.422 8.616 14.138a31.495 31.495 0 0 0 3.944 1.668 32.834 32.834 0 0 0 3.944-1.668c5.37-2.716 8.616-8.237 8.616-14.138v-7.462c-8.889 0-12.545-4.035-12.545-4.035Z"
      />
      <Path
        stroke="#fff"
        d="m20.84 35.538-.002-.001c-5.181-2.628-8.342-7.974-8.342-13.692v-6.982c4.275-.072 7.335-1.057 9.354-2.057a13.491 13.491 0 0 0 2.319-1.436 9.25 9.25 0 0 0 .401-.332c.11.096.243.208.402.333.507.398 1.27.92 2.315 1.442 2.015 1.003 5.068 1.993 9.33 2.065v6.967c0 5.719-3.146 11.063-8.341 13.69a32.398 32.398 0 0 1-3.72 1.586 30.716 30.716 0 0 1-3.716-1.583Z"
      />
    </G>
    <Path
      fill="#fff"
      d="M21.531 24.218a.52.52 0 0 1-.52-.52v-4.546a3.578 3.578 0 0 1 3.575-3.574 3.578 3.578 0 0 1 3.574 3.574v.889a.52.52 0 0 1-1.039 0v-.89a2.538 2.538 0 0 0-2.535-2.534 2.538 2.538 0 0 0-2.535 2.535v4.546a.52.52 0 0 1-.52.52Z"
    />
    <Path
      fill="url(#d)"
      d="M27.802 31.473h-6.428a1.805 1.805 0 0 1-1.806-1.805V23.24c0-.997.809-1.805 1.806-1.805h6.428c.998 0 1.806.808 1.806 1.805v6.427c0 .997-.808 1.805-1.806 1.805Z"
    />
    <Path
      fill="url(#e)"
      d="M19.568 27.342v2.331c0 .997.809 1.806 1.806 1.806h6.428c.998 0 1.806-.809 1.806-1.806v-2.331h-10.04Z"
    />
    <Path
      fill="url(#f)"
      d="M24.571 29.345a1.157 1.157 0 0 1-1.122-1.16v-.726a2.11 2.11 0 0 1-.97-1.953 2.128 2.128 0 0 1 2.113-1.95c1.169 0 2.12.95 2.12 2.119a2.13 2.13 0 0 1-.977 1.784v.743c0 .305-.118.592-.334.808a1.136 1.136 0 0 1-.809.335h-.021Z"
    />
    <Path
      fill="url(#g)"
      d="M26.086 25.677a1.496 1.496 0 1 0-2.265 1.283.507.507 0 0 1 .249.434v.793c0 .286.224.531.51.537a.52.52 0 0 0 .53-.52v-.81c0-.175.089-.34.24-.429.44-.26.736-.74.736-1.288Z"
    />
    <Path
      fill="url(#h)"
      d="M28.897 24.873h-1.413a.312.312 0 1 0 0 .623h1.413a.312.312 0 1 0 0-.623Z"
    />
    <Path
      fill="url(#i)"
      d="M28.897 26.151h-1.413a.312.312 0 1 0 0 .624h1.413a.312.312 0 1 0 0-.624Z"
    />
    <Path
      fill="url(#j)"
      d="M28.897 27.423h-1.413a.312.312 0 1 0 0 .623h1.413a.312.312 0 1 0 0-.623Z"
    />
    <Path
      fill="url(#k)"
      d="M21.69 24.874h-1.413a.312.312 0 1 0 0 .623h1.413a.312.312 0 1 0 0-.623Z"
    />
    <Path
      fill="url(#l)"
      d="M21.69 26.154h-1.413a.312.312 0 1 0 0 .624h1.413a.312.312 0 0 0 0-.624Z"
    />
    <Path
      fill="url(#m)"
      d="M21.69 27.422h-1.413a.312.312 0 1 0 0 .623h1.413a.312.312 0 1 0 0-.623Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={7.44}
        x2={40.574}
        y1={21.364}
        y2={21}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#09CF37" />
        <Stop offset={0.518} stopColor="#09CF37" />
        <Stop offset={0.521} stopColor="#117328" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={11.574}
        x2={40.574}
        y1={22}
        y2={22}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#00C72E" />
        <Stop offset={0.443} stopColor="#01BF2D" />
        <Stop offset={0.908} stopColor="#117328" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={22.207}
        x2={27.147}
        y1={24.074}
        y2={29.014}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="e"
        x1={24.588}
        x2={24.588}
        y1={29.262}
        y2={31.775}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FEA613" stopOpacity={0} />
        <Stop offset={1} stopColor="#E94444" />
      </LinearGradient>
      <LinearGradient
        id="f"
        x1={26.186}
        x2={23.079}
        y1={27.838}
        y2={24.73}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="g"
        x1={23.189}
        x2={24.61}
        y1={24.848}
        y2={26.269}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#5A5A5A" />
        <Stop offset={1} stopColor="#444" />
      </LinearGradient>
      <LinearGradient
        id="h"
        x1={28.19}
        x2={28.19}
        y1={25.801}
        y2={24.938}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="i"
        x1={28.19}
        x2={28.19}
        y1={27.079}
        y2={26.216}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="j"
        x1={28.19}
        x2={28.19}
        y1={28.351}
        y2={27.488}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="k"
        x1={20.983}
        x2={20.983}
        y1={25.802}
        y2={24.939}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="l"
        x1={20.983}
        x2={20.983}
        y1={27.082}
        y2={26.219}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
      <LinearGradient
        id="m"
        x1={20.983}
        x2={20.983}
        y1={28.35}
        y2={27.487}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FD0" />
        <Stop offset={1} stopColor="#FFB000" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
