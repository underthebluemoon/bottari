/**
 * @file client/src/components/logo/BottariIcon.jsx
 * @description 보따리 아이콘 컴포넌트
 * 251213 v1.0.0 N init
 */

import "./BottariIcon.css";

const BottariIcon = ({ width = 70, height = 100, className = "" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 70 100"
      width={width}
      height={height}
      className={className}
    >
      <defs>
        <style>
          {`.bottari-icon-cls-2,.bottari-icon-cls-9{fill:#fbefef;}.bottari-icon-cls-3{fill:url(#bottari-icon-radial-gradient);}.bottari-icon-cls-4{fill:url(#bottari-icon-radial-gradient-2);}.bottari-icon-cls-5,.bottari-icon-cls-8{fill:#60c6fa;}.bottari-icon-cls-10,.bottari-icon-cls-11,.bottari-icon-cls-12,.bottari-icon-cls-5,.bottari-icon-cls-6,.bottari-icon-cls-7,.bottari-icon-cls-8,.bottari-icon-cls-9{stroke:#26326f;stroke-linecap:round;stroke-width:1.5px;}.bottari-icon-cls-10,.bottari-icon-cls-12,.bottari-icon-cls-5{stroke-miterlimit:10;}.bottari-icon-cls-12,.bottari-icon-cls-6{fill:#ffbec6;}.bottari-icon-cls-11,.bottari-icon-cls-6,.bottari-icon-cls-7,.bottari-icon-cls-8,.bottari-icon-cls-9{stroke-linejoin:round;}.bottari-icon-cls-10,.bottari-icon-cls-7{fill:#8fe2ff;}.bottari-icon-cls-11{fill:#8be3fa;}`}
        </style>
        <radialGradient
          id="bottari-icon-radial-gradient"
          cx="40.07"
          cy="58.37"
          r="2.81"
          gradientTransform="translate(-24.06 8.92) scale(1.63 0.81)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ffbec6" />
          <stop offset="0.19" stopColor="#ffbfc7" stopOpacity="0.99" />
          <stop offset="0.33" stopColor="#ffc1c9" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffc5cc" stopOpacity="0.89" />
          <stop offset="0.56" stopColor="#ffcbd1" stopOpacity="0.81" />
          <stop offset="0.66" stopColor="#ffd2d8" stopOpacity="0.69" />
          <stop offset="0.76" stopColor="#ffdbdf" stopOpacity="0.56" />
          <stop offset="0.85" stopColor="#ffe5e9" stopOpacity="0.39" />
          <stop offset="0.94" stopColor="#fff1f3" stopOpacity="0.21" />
          <stop offset="1" stopColor="#fffbfc" stopOpacity="0.06" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="bottari-icon-radial-gradient-2"
          cx="28.91"
          cy="58.49"
          r="2.81"
          gradientTransform="translate(-24.06 9.02) scale(1.63 0.81)"
          xlinkHref="#bottari-icon-radial-gradient"
        />
      </defs>
      <polygon
        className="bottari-icon-cls-2"
        points="30.97 38.24 19.47 41.99 10.76 50.11 10.76 60.84 18.76 68.9 31.32 72.49 46.35 69.54 53.72 58.53 55.57 49.77 48.02 39.71 30.97 38.24"
      />
      {/* 안쪽 보따리 - 왼 */}
      <path
        className="bottari-icon-cls-6"
        d="M13.05,49.77l-5,2.74-2.3,9.31.77,6.65,4.81,4.62,2.1.27,3.8.32c5.73,2.7,10.08.83,10.08.83a5.29,5.29,0,0,1,2.12-2.94c-.81-.15-12-2.39-15.68-12.11a18,18,0,0,1-.72-9.69"
      />
      {/* 안쪽 보따리 - 오른 */}
      <path
        className="bottari-icon-cls-7"
        d="M51.79,49c1.68,4.92-.19,10.52-4.92,15.56S34.3,70.8,34.3,70.8c-7,1.18-6.53,3.73-6.53,3.73a14.44,14.44,0,0,0,11.76,0,22.23,22.23,0,0,0,12.57,0l9.36-3.45L63.77,55,51.79,49"
      />
      {/* 바깥 보따리 - 오른 */}
      <path
        className="bottari-icon-cls-6"
        d="M40.77,39.93s8.28,1.56,11,9.09a12.27,12.27,0,0,1,5,9.65s5.6,12.19-4.36,15.74c0,0,7.53,1.12,13.63-3.48s4-13.14,2-17.18c-1.44-2.93-2.27-5.29-2.78-6-4.81-7.19-12.7-9.24-15.22-9.79l-11.67-1.4v2.3Z"
      />
      {/* 바깥 보따리 - 왼 */}
      <path
        className="bottari-icon-cls-7"
        d="M32.52,39.56s-9.52-1.06-17,8.22a10.24,10.24,0,0,0-3.14,2.58c-1.17,1.44-2.41,3.79-2.34,5.69a7.39,7.39,0,0,1-.14,1.87,3,3,0,0,1-.55,1.52,4.31,4.31,0,0,0-.88,1.09,12,12,0,0,0-.81,1.88a10.46,10.46,0,0,0,1.4,7.38,9.69,9.69,0,0,0,4.1,3.62,8.65,8.65,0,0,1-5.32-2.3c-4-3.83-2.77-10.6-2.28-13.19C8,45.18,22.39,38.54,25,37.4l4.25-.89h2.3Z"
      />
      {/* 왼쪽 귀 */}
      <path
        className="bottari-icon-cls-12"
        d="M33.31,33.72a16.48,16.48,0,0,0-2.56-4.55A12.45,12.45,0,0,0,28,26.45c-2.34-1.59-3.15-.66-6.48-2a43.21,43.21,0,0,1-6.62-3.33c-1-.73-1.8-1-2.23-.66-1,.66.36,4.06.89,5.42,1.53,4,2.39,6.2,4.66,8.17,4.41,3.82,10.7,3.69,14.12,3.62h.13"
      />
      <path className="bottari-icon-cls-5" d="M33.31,35.11a16.63,16.63,0,0,1-4.67-3.51" />
      {/* 오른쪽 귀 */}
      <path
        className="bottari-icon-cls-10"
        d="M39.25,33.74A21.85,21.85,0,0,1,43.35,27a10.88,10.88,0,0,1,4.5-3.39,5.62,5.62,0,0,1,4.25-.19,14.38,14.38,0,0,0,6.41-.12c2.92-.65,8.59-4.54,9.46-3.74s-.94,5-2.62,7.53a23.65,23.65,0,0,1-4,4.42,24.06,24.06,0,0,1-6.68,4.88A19.9,19.9,0,0,1,49.29,38,19.51,19.51,0,0,1,40,37.13"
      />
      <path className="bottari-icon-cls-5" d="M39.35,35.48A9.75,9.75,0,0,0,44.69,33" />
      {/* 매듭 */}
      <path
        className="bottari-icon-cls-11"
        d="M38.84,33.65A11.23,11.23,0,0,1,39.53,37a3.54,3.54,0,0,0,1,2.55s-4.13,1.38-4.51.78c0,0-3.11.44-3.23-1.22s.37-6.65,3.23-6.34a2.7,2.7,0,0,1,1.32-.68,3,3,0,0,1,2.34.62Z"
      />
      <path className="bottari-icon-cls-8" d="M38.84,33.65s-4,1.63-2.53,6.33" />
      {/* 홍조 */}
      <ellipse className="bottari-icon-cls-3" cx="41.15" cy="56.42" rx="5.9" ry="2.61" />
      <ellipse className="bottari-icon-cls-4" cx="22.99" cy="56.62" rx="5.9" ry="2.61" />
      {/* 입 */}
      <rect className="bottari-icon-cls-9" x="28.64" y="56.16" width="6.86" height="4.68" />
      {/* 눈 */}
      <line className="bottari-icon-cls-8" x1="25.82" y1="51.49" x2="25.82" y2="55.01" />
      <line className="bottari-icon-cls-8" x1="38.35" y1="51.49" x2="38.35" y2="55.01" />
    </svg>
  );
};

export default BottariIcon;
