import React, { useState } from 'react';
import { SOFTWARE_TOOLS } from '../data/portfolioData';

type DomainTab = 'all' | 'd1' | 'd2' | 'd3' | 'd4';

export const SkillsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DomainTab>('all');

  return (
    <div className="flex flex-col w-full">
      {/* Top Atmospheric Glows */}
      <div className="relative w-full overflow-hidden pointer-events-none">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-[140px]"></div>
        <div className="absolute -top-20 right-1/4 w-[420px] h-[420px] bg-secondary-container/20 rounded-full blur-[160px]"></div>
      </div>

      {/* Header Section */}
      <section className="w-full px-4 md:px-margin-desktop pt-12 pb-16 relative">
        <div className="flex flex-col gap-space-sm max-w-5xl">
          <div className="flex items-center gap-space-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse shadow-[0_0_10px_#00f0ff]"></span>
            <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
              專業能力目錄 · 核心技術
            </span>
            <span className="font-label-mono text-label-mono text-on-surface-variant">
              / 系統版本 4.5.0
            </span>
          </div>
          <h1 className="font-headline-xl text-3xl md:text-headline-xl text-on-surface tracking-tight uppercase">
            專業領域技能體系
          </h1>
          <p className="font-body-xl text-lg md:text-body-xl text-on-surface-variant max-w-3xl leading-relaxed mt-space-xs">
            將系統化工程工藝融合前瞻視覺想像，精準打造高張力 2D 編輯系統、超寫實 3D 空間維度、生成式概念影像與物理驅動動態視覺。
          </p>

          {/* Quick Metrics Telemetry Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md mt-space-lg pt-space-md border-t border-surface-container-highest">
            <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-xs shadow-sm border border-surface-container-highest">
              <span className="font-label-mono text-label-mono text-on-surface-variant">創作引擎矩陣</span>
              <span className="font-headline-md text-headline-md text-on-surface">10+ 專業軟體</span>
              <span className="font-label-caps text-label-caps text-primary">跨領域整合</span>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-xs shadow-sm border border-surface-container-highest">
              <span className="font-label-mono text-label-mono text-on-surface-variant">解析度與色深</span>
              <span className="font-headline-md text-headline-md text-on-surface">8K / 32 位元</span>
              <span className="font-label-caps text-label-caps text-secondary">ACEScg 色彩管線</span>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-xs shadow-sm border border-surface-container-highest">
              <span className="font-label-mono text-label-mono text-on-surface-variant">光影精確度</span>
              <span className="font-headline-md text-headline-md text-on-surface">路徑追蹤</span>
              <span className="font-label-caps text-label-caps text-primary">物理光譜精準</span>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-xs shadow-sm border border-surface-container-highest">
              <span className="font-label-mono text-label-mono text-on-surface-variant">動態幀率</span>
              <span className="font-headline-md text-headline-md text-on-surface">60–120 FPS</span>
              <span className="font-label-caps text-label-caps text-secondary">即時物理模擬</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Domain Filter Navigation */}
      <section className="w-full px-4 md:px-margin-desktop pb-8 sticky top-20 z-40 bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-space-sm overflow-x-auto pb-2 scrollbar-none">
          {[
            { key: 'all', label: '全域視圖', icon: 'view_quilt' },
            { key: 'd1', label: '01. 2D 平面設計', icon: 'auto_stories' },
            { key: 'd2', label: '02. 3D 建模與渲染', icon: 'view_in_ar' },
            { key: 'd3', label: '03. 數位藝術與概念創作', icon: 'draw' },
            { key: 'd4', label: '04. 動態設計與視覺特效', icon: 'motion_blur' },
          ].map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as DomainTab)}
                className={`px-space-md py-space-sm rounded-lg font-label-caps text-label-caps uppercase transition-all flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'bg-secondary-container/40 text-primary shadow-[0_0_12px_rgba(0,240,255,0.25)] border border-primary-container/40'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4 Core Domains Showcase Grid */}
      <section className="w-full px-4 md:px-margin-desktop py-space-md flex flex-col gap-16">
        {/* Domain 01: 2D Graphic Design */}
        {(activeTab === 'all' || activeTab === 'd1') && (
          <div className="domain-section grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch animate-fade-in">
            <div className="lg:col-span-4 flex flex-col justify-between p-space-lg bg-surface-container-low rounded-xl shadow-lg border border-surface-container-highest">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-label-mono text-primary uppercase">領域 // 01</span>
                  <span className="font-label-caps text-label-caps px-space-sm py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant">字體與品牌識別</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">平面與視覺設計體系</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                  融合精準微排版與激進結構版面動態，涵蓋大型響應式品牌設計系統、限量藝術孔版海報及高精度網格出版物。
                </p>
                <div className="flex flex-col gap-space-sm mt-space-md">
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">01 / 平面設計</span>
                    <p className="font-body-sm text-body-sm text-on-surface">平面視覺架構與版面空間層次</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">02 / 海報與視覺排版</span>
                    <p className="font-body-sm text-body-sm text-on-surface">編輯視覺海報與參數化字體排版系統</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">03 / 品牌識別設計</span>
                    <p className="font-body-sm text-body-sm text-on-surface">品牌規範手冊、設計代幣與元件系統</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">04 / 色彩與構圖</span>
                    <p className="font-body-sm text-body-sm text-on-surface">高對比色彩理論與黃金比例視覺構圖</p>
                  </div>
                </div>
              </div>
              <div className="mt-space-lg pt-space-md flex flex-wrap gap-2">
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">可變字型</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">瑞士網格</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">向量幾何</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">CMYK / 特別色印刷</span>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,240,255,0.2)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPvnQjJuLSR_hczDNRe755Mo6ymj55bs7_uWGHW3HUixqePR6g8hf0z_nXTjKf5CDZabxt-n0_pNhCUBep_WbydYk7DivzvpyqZNvMa3Q9KCCtdYnsdNkwJBX-9NgpKX6AOBsD2XSu8YWrt403fehb47oksoqiyU-zWNRVPOo3lgqsgP65H0mLxlcS3WFlSpRQ7FKfLbnZVIlkSfnO82_wXK0yvaAwZW6Qz2CckPQ')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <span className="font-label-caps text-label-caps text-primary uppercase">字體排版標本</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">結構化網格型錄實驗</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">運用客製化等寬字體與嚴謹基線對齊系統打造之多欄前衛雙語型錄排版。</p>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(220,184,255,0.2)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDcOj3-u3O46TooNMl7ylCVVQWc0iDUm_6eOXaVM8PFTeIEuZb8iirICZmwM-2DMyhrH5KZqWH-CtmeO11cqkX-wR1MvRgNF8TZnxhqjG0B_rC_ss36ZyZOoJyS_AgjPFo6A0yI2Crt-rAnAjNVYt3MWKmQzno5ZiwoCPgjJBAZw6ns6x3sujUoSJ6gsq0YZIG9qgMpZtZD_6CXGU0QOi2uR1SXeUlzUuke7af6aNk')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">品牌識別系統</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">全套企業視覺識別規範</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">涵蓋動態響應式標準字、印刷後加工工藝與數位設計系統的完整企業識別架構。</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Domain 02: 3D Modeling & Rendering */}
        {(activeTab === 'all' || activeTab === 'd2') && (
          <div className="domain-section grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch animate-fade-in">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-space-md order-2 lg:order-1">
              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,240,255,0.25)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB4HxIYPd_UCIqo9YVdhpnrXz4H3QbimfvdAbyEwAyFljR5Xm3spFaPxs5scIEsfjiET03eUndLU-_-G-PgsWIuXrxCv4Pa2hQaeAiklentFFyHWEezWogximYHrrMGpzykhc1f-D-AOkzoJNidIz5-vM6CoymzNTCcBg1C3zVjZFszV1vu6d5JKByj3GXV02ZzGPOcD8rdvZU3b7zOWMSRVmiX2iUbu4wS-AeNAB4')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="font-label-mono text-label-mono text-primary bg-surface-container-highest px-1.5 py-0.5 rounded">8K UDIM</span>
                    <span className="font-label-mono text-label-mono text-on-surface-variant">OCTANE 光線追蹤</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Sub-D 硬表面機械組件</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">採用非破壞性程序化布林拓撲與純淨四邊面布線打造之精密微機械結構。</p>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(220,184,255,0.25)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPM_kGQNx3a9a0JCGrsJDN6b8bLFPFdNZdECIlogwmIuZ9xVkJhtCPpdmscrgx5Kh-VE9QRhpITIjSSoSmtl-7CPoueMKd718gBKQcapkHdd8w3sUlpWYP_-fgP8PdeoP0nD0uNWcPSg3IsIEeFSQxgIU6YIpTQZF47E-N0jCj0tZjNf8f7lkDJwpatpEoT9ClaggAVf3nj-1mKVEp72xz3p0ejaE1BL5RH3UDYl0')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="font-label-mono text-label-mono text-secondary bg-surface-container-highest px-1.5 py-0.5 rounded">PBR 複合材質</span>
                    <span className="font-label-mono text-label-mono text-on-surface-variant">焦散色散效果</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">氛圍空間場景陳設</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">結合光譜玻璃吸收率、各向異性微粗糙度與電影級色調映射的體積光影環境。</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between p-space-lg bg-surface-container-low rounded-xl shadow-lg order-1 lg:order-2 border border-surface-container-highest">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-label-mono text-secondary uppercase">領域 // 02</span>
                  <span className="font-label-caps text-label-caps px-space-sm py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant">三維空間合成</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">三維建模與光線渲染</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                  將概念拓撲轉化為觸手可及的數位物質，精熟程序化著色節點、物理路徑追蹤、體積霧氣密度與建築級場景構圖。
                </p>
                <div className="flex flex-col gap-space-sm mt-space-md">
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">01 / 3D 建模</span>
                    <p className="font-body-sm text-body-sm text-on-surface">硬表面機械綁定與有機曲面雕刻</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">02 / 材質與貼圖</span>
                    <p className="font-body-sm text-body-sm text-on-surface">程序化著色器、多象限 UDIM 與 PBR 貼圖</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">03 / 場景配置</span>
                    <p className="font-body-sm text-body-sm text-on-surface">空間視覺構圖、道具陳設與動態鏡頭語言</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">04 / 燈光與渲染</span>
                    <p className="font-body-sm text-body-sm text-on-surface">電影級棚拍燈光架設與寫實路徑追蹤</p>
                  </div>
                </div>
              </div>
              <div className="mt-space-lg pt-space-md flex flex-wrap gap-2">
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">SubD 網格</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">Redshift / Octane</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">Substance PBR</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">ACES 色彩空間</span>
              </div>
            </div>
          </div>
        )}

        {/* Domain 03: Visual Art & Creation */}
        {(activeTab === 'all' || activeTab === 'd3') && (
          <div className="domain-section grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch animate-fade-in">
            <div className="lg:col-span-4 flex flex-col justify-between p-space-lg bg-surface-container-low rounded-xl shadow-lg border border-surface-container-highest">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-label-mono text-primary uppercase">領域 // 03</span>
                  <span className="font-label-caps text-label-caps px-space-sm py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant">概念視覺想像</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">數位藝術與概念創作</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                  透過高精細數位繪景、生成式演算法與概念藝術指導，為影視娛樂、遊戲與藝廊展覽開拓未知的視覺疆界。
                </p>
                <div className="flex flex-col gap-space-sm mt-space-md">
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">01 / 數位藝術</span>
                    <p className="font-body-sm text-body-sm text-on-surface">數位視覺創作與生成式演算法美學</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">02 / 概念視覺設計</span>
                    <p className="font-body-sm text-body-sm text-on-surface">概念關鍵幀繪製與前瞻世界觀建構</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">03 / 創意合成</span>
                    <p className="font-body-sm text-body-sm text-on-surface">高階數位繪景、精細修圖與影像蒙太奇</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-primary">04 / 實驗性創作</span>
                    <p className="font-body-sm text-body-sm text-on-surface">跨媒材實驗創作與即時著色器研發</p>
                  </div>
                </div>
              </div>
              <div className="mt-space-lg pt-space-md flex flex-wrap gap-2">
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">關鍵幀設計</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">世界觀設定</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">繪景合成</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">視覺敘事</span>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,240,255,0.2)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB5AA1aKmZuRi0VJxnEZmean5_yBRJ03tQVyos74JhlbYdAJXONi4sl0Lf0UMQ9KgW83jivxexYqf97B6x3BWQBriFopgXjyYKaWRH3LnibFJi5lCmPy-HupAqaUll6Pz-Qz54xlpR5h326uDUSf4A1WNwNCRKmbvhvKYw4Z3xFnckL4uN9WGLv83TZn4ewhR2zfV7eC80pl45WQX1ZnQmM5GDXw70VrukRgLhlTmI')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <span className="font-label-caps text-label-caps text-primary uppercase">概念關鍵幀</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">泰坦巨艦地平線</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">描繪極致電影感尺度、體積沙塵風暴與重工業硬體結構的科幻氛圍情緒板。</p>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(220,184,255,0.2)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBlnjP8FJvoZzSF80Lgce7oNtFy4Pk9DjT1pPDiut10eCCr0YqqyVtj6szbgW2iyKayMtL2rCuiIaqZiyrBgMCa8vaiTJ6h_yatcMPlZ52X0On1myl4gZ2lNOpgTUVAE2yJNA9X2B0KgxaSPWPyxcupKa3_8MNax2-JOmw7S7hdSl3Ubls24JFYJIiDswCQz3XcAtwqOhI0Hib_M7zk4ss-E1Rr-UjKdNMq6hqQHLc')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">生成式共生形態</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">仿生合成體實驗</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">探索演算法生長規則、非歐幾里得幾何造型與次表面散射折射材質表現。</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Domain 04: Motion Design & VFX */}
        {(activeTab === 'all' || activeTab === 'd4') && (
          <div className="domain-section grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch animate-fade-in">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-space-md order-2 lg:order-1">
              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,240,255,0.25)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8BO0eyias0pijUuiXjkeVPYj2sxlmlMvf2vFdEBjZ6zjBHURC5U0h64TYjVIWGcA8N3_nus0jCV5B-X2JthH35xdXhouZuM9-eu65N1CwMVqNBySj6Jwf7kvs6s99ErSo8Rwt9l7grjI_njSR2xmh4NvjlCy3YMTSj3Y2Idt_ESvFWNRhdbydGiUnxv_tqTVQEBC_PyfXnPek6OugV6ojN8sqoUF8W7ldp5U5Bs0')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-2 h-2 rounded-full bg-primary-container animate-ping"></span>
                    <span className="font-label-mono text-label-mono text-primary">動態引擎</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">動態字形與聲響律動</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">由音訊驅動的動態字體，結合 3D 空間變形並與客製音效精準同步。</p>
                </div>
              </div>

              <div className="group relative rounded-xl overflow-hidden bg-surface-container min-h-[380px] flex flex-col justify-end p-space-lg shadow-md transition-all duration-300 hover:shadow-[0_0_24px_rgba(220,184,255,0.25)] border border-surface-container-highest">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfCjC9qLkYfnI1489mNyV9l15_xC2z48WdmQE5Kh9-RvHgCYvHi5mdxaDm_s4ZzE4GQXVANuEKDzWXfOQkBhsnj1mc5bfLmIeEw8ISrxnQZX7OBFl8spUdMxEyk_ZbRZzCiB4n6FoHTtU_--0bMGaPtzc-4av9hYYLnYddcX6aiyOcZTqYIjBZ2LycQfhu10K2IR7xvM0EhSelcbs3WQfh7zh54bxLg_k_RjTGx80')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent"></div>
                <div className="relative z-10 flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="font-label-mono text-label-mono text-secondary bg-surface-container-highest px-1.5 py-0.5 rounded">GPU 模擬</span>
                    <span className="font-label-mono text-label-mono text-on-surface-variant">NIAGARA / EMBERGEN</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">粒子物理動力學</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">運用自訂向量力場、旋度噪波擾動與速度向量場實現即時粒子渦流運算。</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between p-space-lg bg-surface-container-low rounded-xl shadow-lg order-1 lg:order-2 border border-surface-container-highest">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-mono text-label-mono text-secondary uppercase">領域 // 04</span>
                  <span className="font-label-caps text-label-caps px-space-sm py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant">動態與物理模擬</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">動態設計與視覺特效</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
                  為靜態視覺注入生命力、速度感與動態張力，專精進階動態圖像、攝影機追蹤、無縫合成與物理特效模擬。
                </p>
                <div className="flex flex-col gap-space-sm mt-space-md">
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">01 / 動態圖像設計</span>
                    <p className="font-body-sm text-body-sm text-on-surface">動態識別系統、片頭序列與介面動效</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">02 / 影像後製</span>
                    <p className="font-body-sm text-body-sm text-on-surface">節點式影像合成、ACES 調色與母帶精修</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">03 / 動態視覺效果</span>
                    <p className="font-body-sm text-body-sm text-on-surface">布料模擬、剛體動力學與流體仿真特效</p>
                  </div>
                  <div className="p-space-sm bg-surface-container rounded-lg border border-surface-container-highest">
                    <span className="font-label-caps text-label-caps text-secondary">04 / 視覺特效</span>
                    <p className="font-body-sm text-body-sm text-on-surface">CGI 合成特效、3D 空間反求與音訊互動</p>
                  </div>
                </div>
              </div>
              <div className="mt-space-lg pt-space-md flex flex-wrap gap-2">
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">光流補幀</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">多通道 EXR</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">Unreal Niagara</span>
                <span className="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-mono text-label-mono">After Effects</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Software Tools Ecosystem */}
      <section className="w-full px-4 md:px-margin-desktop py-20 bg-surface-container-lowest/50 relative border-t border-surface-container-high/40">
        <div className="flex flex-col gap-space-sm mb-12">
          <div className="flex items-center gap-space-xs">
            <span className="font-label-mono text-label-mono text-primary uppercase">DCC 數位創作工具生態</span>
            <span className="h-px w-12 bg-surface-container-highest"></span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight uppercase">
            核心軟體裝備與專業工作棧
            <span className="block text-secondary font-light text-headline-sm mt-1">
              無灌水百分比，直接展現各項工具之實戰專精領域
            </span>
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            依循每套軟體的架構強項，透過 Alembic、USD 與 ACES 色彩管線無縫串接，消除跨軟體製作阻力。
          </p>
        </div>

        {/* 10 Tool Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
          {SOFTWARE_TOOLS.map((tool) => (
            <div
              key={tool.id}
              className={`group p-space-lg rounded-xl bg-surface-container-low hover:bg-surface-container transition-all duration-300 flex flex-col justify-between shadow-md hover:shadow-[0_0_20px_${
                tool.badgeType === 'primary' ? 'rgba(0,240,255,0.2)' : 'rgba(220,184,255,0.2)'
              }] border border-surface-container-highest`}
            >
              <div>
                <div className="flex items-center justify-between mb-space-md">
                  <div className={`w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center ${
                    tool.badgeType === 'primary' ? 'text-primary' : 'text-secondary'
                  } group-hover:scale-110 transition-transform`}>
                    <span className="material-symbols-outlined text-[28px]">{tool.icon}</span>
                  </div>
                  <span className={`font-label-caps text-label-caps bg-surface-container px-2 py-0.5 rounded ${
                    tool.badgeType === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}>
                    {tool.badge}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{tool.name}</h3>
                <p className="font-label-mono text-label-mono text-on-surface-variant mt-1">{tool.versionSubtitle}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm">{tool.description}</p>
              </div>
              <div className="mt-space-md pt-space-sm flex flex-wrap gap-1.5 border-t border-surface-container-high/40">
                {tool.tags.map((tag) => (
                  <span key={tag} className="text-label-caps font-label-caps text-on-surface-variant bg-surface-container-highest px-1.5 py-0.5 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Integrated Workflow Methodology */}
      <section className="w-full px-4 md:px-margin-desktop py-20 border-t border-surface-container-high/40">
        <div className="flex flex-col gap-space-sm mb-12">
          <div className="flex items-center gap-space-xs">
            <span className="font-label-mono text-label-mono text-secondary uppercase">工程流程架構</span>
            <span className="h-px w-12 bg-surface-container-highest"></span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight uppercase">
            概念至終端交付之全流程管線架構
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            經過精密校準的四階段製程管線，兼顧電影級精準度、快速迭代與毫不妥協的最終渲染品質。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-space-md relative">
          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between shadow-md relative group hover:bg-surface-container transition-all border border-surface-container-highest">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-headline-lg text-headline-lg text-primary font-extrabold">01</span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">階段 // 前期探索</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">概念定調與情緒版</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                前瞻敘事草圖繪製、色彩計畫規劃、字體搭配選型與視覺參考矩陣建立。
              </p>
              <div className="p-space-xs bg-surface-container rounded font-label-mono text-label-mono text-primary">
                產出：藝術指導提案簡報
              </div>
            </div>
            <div className="mt-space-lg flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps">
              <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
              確立視覺方向
            </div>
          </div>

          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between shadow-md relative group hover:bg-surface-container transition-all border border-surface-container-highest">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-headline-lg text-headline-lg text-secondary font-extrabold">02</span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">階段 // 粗模結構</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">空間拓撲與 3D 建模</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                線框體積配置、鏡頭焦段鎖定、硬表面 Sub-D 拓撲建模與程序化修改器架設。
              </p>
              <div className="p-space-xs bg-surface-container rounded font-label-mono text-label-mono text-secondary">
                產出：灰模 3D 場景 (.usd)
              </div>
            </div>
            <div className="mt-space-lg flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps">
              <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
              模型結構定案
            </div>
          </div>

          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between shadow-md relative group hover:bg-surface-container transition-all border border-surface-container-highest">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-headline-lg text-headline-lg text-primary font-extrabold">03</span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">階段 // 材質打光</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">視覺定調與物理模擬</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                PBR 物質貼圖繪製、路徑追蹤燈光架設、體積大氣霧氣營造與物理模擬烘焙。
              </p>
              <div className="p-space-xs bg-surface-container rounded font-label-mono text-label-mono text-primary">
                產出：32 位元多通道 EXR
              </div>
            </div>
            <div className="mt-space-lg flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps">
              <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
              光譜視覺定案
            </div>
          </div>

          <div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between shadow-md relative group hover:bg-surface-container transition-all border border-surface-container-highest">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="font-headline-lg text-headline-lg text-secondary font-extrabold">04</span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">階段 // 母帶交付</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">影像合成與成品輸出</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                ACES 色彩一致性校對、光學耀斑合成、音效動態同步與多規格母帶檔案封裝。
              </p>
              <div className="p-space-xs bg-surface-container rounded font-label-mono text-label-mono text-secondary">
                產出：8K TIFF / ProRes 4444XQ
              </div>
            </div>
            <div className="mt-space-lg flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps">
              <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
              最終作品正式交付
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
