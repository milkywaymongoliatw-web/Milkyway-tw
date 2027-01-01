import React from 'react';
import { SEO } from '../components/seo/SEO';
import { GuideRegisterApp } from '../components/guide-register/GuideRegisterApp';

/** 가이드 모바일 등록(/guide-register) — 관리자가 카톡 · 라인으로 보내는 링크. 검색에는 내보내지 않음. */
export const GuideRegister: React.FC = () => (
    <>
        <SEO
            title="導遊登錄"
            description="Milkyway Mongolia 的導遊登錄頁面。"
            canonical="/guide-register"
            robots="noindex, nofollow"
        />
        <GuideRegisterApp />
    </>
);
