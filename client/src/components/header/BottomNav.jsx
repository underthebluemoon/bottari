/**
 * @file client/src/components/header/BottomNav.jsx
 * @description 모바일용 하단 네비이션 컴포넌트
 * 251213 v1.0.0 N init
 */

import "./BottomNav.css";

import BottariIcon from "../logo/BottariIcon.jsx";

// 아이콘 import
import { User, Languages, Menu } from 'lucide-react';

export default function BottomNav() {
  
  return(
    <>
      <div className="bottom-nav-container">
        <div className="bottom-nav-icon bottom-nav-click-effect">
          <h3>홈</h3>
        </div>
        <div className="bottom-nav-divider"></div>
        <div className="bottom-nav-icon bottom-nav-click-effect">
          <h3>예약</h3>
        </div>
        <div className="bottom-nav-divider"></div>
        <div className="bottom-nav-icon bottom-nav-click-effect">
          <h3>조회</h3>
        </div>
        <div className="bottom-nav-divider"></div>
        <div className="bottom-nav-icon bottom-nav-click-effect">
          <h3>요금</h3>
        </div>
      </div>
    </>
  )
}