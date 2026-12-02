import React from 'react';
import { ComparisonSlider } from '../components/ComparisonSlider';
import { Turntable3D } from '../components/Turntable3D';
import { PageType } from '../types';

interface CaseStudiesViewProps {
  onNavigate: (page: PageType) => void;
}

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Top Intro Ribbon & Case Study Header */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl flex flex-col gap-space-lg relative overflow-hidden">
        <div className="absolute -top-32 -left-20 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md z-10">
          <div className="flex flex-col gap-space-xs max-w-3xl">
            <div className="flex items-center gap-space-xs">
              <span className="font-label-mono text-label-mono text-primary uppercase tracking-widest">
                檔案庫 // 深度案例 #04
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-container"></span>
              <span className="font-label-mono text-label-mono text-on-surface-variant uppercase">
                全流程拆解
              </span>
            </div>
            <h1 className="font-headline-xl text-3xl md:text-headline-xl text-on-surface uppercase tracking-tight">
              深入案例解析
            </h1>
            <p className="font-body-xl text-lg md:text-body-xl text-on-surface-variant">
              完整呈現從最初微縮草稿、演算法拓撲建模到光譜路徑追蹤渲染的動態機械時計創作歷程。
            </p>
          </div>
          <div className="flex items-center gap-space-sm self-start lg:self-auto bg-surface-container-low px-space-md py-space-sm rounded-xl shadow-md border border-surface-container-highest">
            <span className="material-symbols-outlined text-primary text-sm">terminal</span>
            <span className="font-label-mono text-label-mono text-on-surface-variant">
              文件編碼：<strong className="text-on-surface">KZ-CHR-2024-V3</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Section 1: Project Cover & Metadata Bar */}
      <section className="w-full px-4 md:px-margin-desktop pb-space-xl relative">
        <div className="relative w-full rounded-xl overflow-hidden shadow-2xl bg-surface-container-lowest group border border-surface-container-highest">
          <div
            className="w-full h-[65vh] min-h-[500px] bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAlsc98Tfhpl6XDAsc_VwIqewlPLzfhZ9aMistHRd_wkxrQXmTqaqBLTYW-e38VHrntTnHIixU1ClanZzHonv6RroVkr3GU0Jw3UuFb6SQIuKamSloCVWRuWzjta3COlqPjYcBKuA9GJB1YuWonEK9Jk22zSIcDLwvSV13xMB9qKnjHDnZZOicjRq8TrIsYDb29o7KqXsBW9zenpmw7usmImtIf89tR_SWxUei4XCI')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/80 to-transparent flex flex-col justify-end p-space-md md:p-space-xl">
            <div className="flex flex-col gap-space-md max-w-4xl">
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="px-space-sm py-space-xs rounded-full bg-secondary-container/50 text-secondary font-label-caps text-label-caps uppercase border border-secondary/30">
                  精選機械時計專案
                </span>
                <span className="px-space-sm py-space-xs rounded-full bg-surface-container-highest text-primary-fixed font-label-caps text-label-caps uppercase">
                  3,400 組裝配零件
                </span>
                <span className="px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-caps text-label-caps uppercase">
                  8K UDIM 資產貼圖
                </span>
              </div>
              <h2 className="font-display-hero text-4xl sm:text-6xl md:text-display-hero text-on-surface uppercase leading-none tracking-tighter">
                CHRONOS METALLIC
              </h2>
              <p className="font-headline-sm text-headline-sm text-primary-fixed-dim uppercase tracking-wider -mt-space-xs">
                動態奢華機械腕錶視覺實驗
              </p>
            </div>
          </div>
        </div>

        {/* Metadata Floating Pill Tray */}
        <div className="w-full mt-space-md bg-surface-container-low/90 backdrop-blur-xl rounded-xl p-space-md shadow-xl grid grid-cols-2 md:grid-cols-4 gap-space-md border border-surface-container-highest">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">委託方</span>
            <span className="font-headline-sm text-headline-sm text-on-surface">獨立藝術指導研發</span>
            <span className="font-label-mono text-label-mono text-outline">自主發起實驗專案</span>
          </div>
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">執掌範疇</span>
            <span className="font-headline-sm text-headline-sm text-on-surface">3D 建模與材質著色</span>
            <span className="font-label-mono text-label-mono text-outline">動態機構綁定與燈光</span>
          </div>
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">製作年度</span>
            <span className="font-headline-sm text-headline-sm text-primary">2024 / Q1 - Q3</span>
            <span className="font-label-mono text-label-mono text-outline">歷時 8 個月打磨</span>
          </div>
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">項目領域</span>
            <span className="font-headline-sm text-headline-sm text-secondary">3D 藝術與動態 CGI</span>
            <span className="font-label-mono text-label-mono text-outline">虛擬高級製錶</span>
          </div>
        </div>
      </section>

      {/* Section 2: Overview & Inception */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-low/40 border-y border-surface-container-high/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          <div className="lg:col-span-4 flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-xs">
              <span className="font-label-mono text-label-mono text-primary uppercase">01 // 專案序章</span>
              <span className="w-6 h-px bg-surface-container-highest"></span>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase">
              專案總覽與創作緣起
            </h3>
            <p className="font-label-mono text-label-mono text-on-surface-variant">
              探索虛擬空間中的超寫實機械微型時計學。
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-space-md">
            <p className="font-body-xl text-body-xl text-on-surface leading-relaxed">
              Chronos Metallic 是一場深入虛擬高級製錶工藝的全面探索，核心目標在於將天文複雜腕錶的微米級公差、金屬重量感與光學穿透表現，毫無保留地重現於數位空間之中。
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              傳統手錶視覺往往為了節省算圖資源而簡化微觀結構；在本專案中，每一根輪軸、擒縱叉、游絲以及防反光合成藍寶石水晶切面皆以 0.001mm 公差精準建構。透過結合古典天文儀軌道美學與航太金屬的俐落幾何，打造出精密運算機械與動態雕塑並存的視覺作品。
            </p>

            {/* Quick Insight Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-md">
              <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-xs border border-surface-container-highest">
                <span className="font-label-caps text-label-caps text-primary uppercase">公差精度</span>
                <span className="font-headline-lg text-headline-lg text-on-surface">0.001<span className="text-primary-fixed-dim text-headline-sm">mm</span></span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">微米級 CAD 對位精準度</span>
              </div>
              <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-xs border border-surface-container-highest">
                <span className="font-label-caps text-label-caps text-secondary uppercase">網格面數密度</span>
                <span className="font-headline-lg text-headline-lg text-on-surface">18.4<span className="text-secondary text-headline-sm">M</span></span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">非破壞性 Sub-D 細分幾何</span>
              </div>
              <div className="bg-surface-container p-space-md rounded-lg flex flex-col gap-space-xs border border-surface-container-highest">
                <span className="font-label-caps text-label-caps text-primary uppercase">算圖核心引擎</span>
                <span className="font-headline-lg text-headline-lg text-on-surface">Octane<span className="text-primary-fixed-dim text-headline-sm">X</span></span>
                <span className="font-label-mono text-label-mono text-on-surface-variant">支援薄膜干涉之光譜路徑追蹤</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Concept & Moodboard */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl">
        <div className="flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div>
              <span className="font-label-mono text-label-mono text-secondary uppercase">02 // 靈感檔案庫</span>
              <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase mt-space-xs">
                概念哲學與情緒版
              </h3>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              揉合 17 世紀天文渾天儀結構與當代超跑鍛造鈦金屬單體殼之跨時代美學。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
            {/* Main Feature Mood Tile */}
            <div className="md:col-span-7 bg-surface-container-low rounded-xl overflow-hidden shadow-lg relative min-h-[380px] group border border-surface-container-highest">
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD-zBQdDSX4FjX9IN4IAbpwD24nI_cUPv8OUL2iVd1l-1_ntWQ074u6YxCal46ROb4UXFbCZimKmslpXYF4bci9aRZi4jCN2MkGn4ut9VSTGoihO_AMEM2Z_kRoutTWJapqXoYKdd6gU5gkRAlIwMrkKkL_DwefQhA9fyb8qSf3DyjOp2gPj3LQenY3zvXdbYsK4Ma1lFhR2paOfQKi6ckNh6R3zKDRhAHvnCs87p4')`,
                }}
              ></div>
              <div className="absolute bottom-0 inset-x-0 p-space-md bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent">
                <span className="font-label-caps text-label-caps text-primary uppercase">參考 01 // 天體時計結構</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">天文渾天儀核心機構</h4>
              </div>
            </div>

            {/* Secondary Mood Tiles */}
            <div className="md:col-span-5 grid grid-rows-2 gap-space-md">
              <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg relative min-h-[180px] group border border-surface-container-highest">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDMbCxNrhNXZMVvVpRqvpoWYXvtQRJIKKV_Y1Sr95HD6YZLZb-At4jMkwyVY0c0z0YJPmkyPDNX12omvosXeaNrdUcgnEJxrOqWw1x-e5Z1Z6ljAuqwRoeH6I6g91wkY1uvtNgXpNydmTq450_yPhOhSFzYLNkIAdiOPdzpujWX4KDs9MykY75-YfKlz-RnUq6s5Hlkk5jzv5nENFese8B5A1iZT7cqfeMAUNobtL0')`,
                  }}
                ></div>
                <div className="absolute bottom-0 inset-x-0 p-space-md bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">參考 02 // 航太級鈦金屬</span>
                  <p className="font-label-mono text-label-mono text-on-surface">五級鈦合金鏡面微粗糙度</p>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg relative min-h-[180px] group border border-surface-container-highest">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAeEyYkxDGvNPO-t6l5ZnXawyBWb6aweJ7e83vT8lInu-KlyRPma1KPxWrtcGLYXym638MEOYvZRCOvyGStjvWmHaMwBCeQuvnbbGNlEfCEsvQ9mb4RcEQjKQglKs4QqSacUy7vHhK5Dh7ZPkzhrQ54v0d5mmfV4dImfjYQXCmaLsGKNsmmFWvniU8MK0-wnSyJNQIxI7KfSCcJByvoyQJ1V7l19xU7KS1HyXNZZls')`,
                  }}
                ></div>
                <div className="absolute bottom-0 inset-x-0 p-space-md bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/85 to-transparent">
                  <span className="font-label-caps text-label-caps text-primary uppercase">參考 03 // 藍寶石焦散光影</span>
                  <p className="font-label-mono text-label-mono text-on-surface">奈米薄膜光學色散干涉</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Material Science & Micro-specularity */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-lowest border-t border-surface-container-high/40">
        <div className="flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-mono text-label-mono text-primary-fixed-dim uppercase">03 // 材質科學研究</span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase">
              視覺微觀研究與高光反射物理
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              針對微切面表面處理、各向異性髮絲紋路與高頻微雕細節進行實證測試與參數調校。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            <div className="bg-surface-container-low p-space-lg rounded-xl shadow-lg flex flex-col gap-space-md border border-surface-container-highest">
              <div className="h-48 rounded-lg overflow-hidden relative">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCLgMUADSjw44-qaCdpGADgNNzCp_ZvO0fmsR5HUoRvoA5ormwGmNC1YgFw6oXEphMpLwhRFGwIztlqxdRFcevFtVGdoeEtkyzfRvQY4pR6fg-u4OrZAhaZR-vehWIHVF7kuyUvSCcYxN_vDgW-1X3P2gXoEIxMigwHQLUOmGdPgo-QD_qpc6xi9OcidT6NMehNShNtl1SqB7704LfuCmordeiK-r03NSy-zQUn2HA')`,
                  }}
                ></div>
                <span className="absolute top-space-xs right-space-xs bg-surface-container-lowest/80 px-space-xs py-0.5 rounded font-label-mono text-label-mono text-primary">貼圖：各向異性方向_08</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-caps text-label-caps text-primary uppercase">研究項目 A</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">放射狀各向異性拉絲</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  模擬車床切削產生的同心微細紋理，透過切線方向貼圖精準控制齒輪盤面的橢圓高光延伸方向。
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-lg rounded-xl shadow-lg flex flex-col gap-space-md border border-surface-container-highest">
              <div className="h-48 rounded-lg overflow-hidden relative">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDBzAf1klOuUQQoQIMSyYl9VT2b7Bi8czruy5E6h8YYGZKiVlMofQc7NQanGcKzzbpmm-u-MupLnJ-qpf0XmQFVPgbDR9aX6dExJbK1rU26urqmggR0g3BaGoAWErfN5Ho1cVJ7Wvg9Q3Ut-bAjzm89MvC4s5T0lDiAujJFOCcv2TTUKrLaVI6dJOoKd0A-8DkKSCB2FUnKLHCsCJ4aVMVDbftAG5yz_8Z0pBBx5xo')`,
                  }}
                ></div>
                <span className="absolute top-space-xs right-space-xs bg-surface-container-lowest/80 px-space-xs py-0.5 rounded font-label-mono text-label-mono text-secondary">置換：32 位元 EXR</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-caps text-label-caps text-secondary uppercase">研究項目 B</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">次微米級雷射蝕刻</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  運用客製化 32 位元浮點向量置換貼圖，將亞毫米級刻度精準蝕刻於類鑽碳（DLC）鍍膜表面。
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-lg rounded-xl shadow-lg flex flex-col gap-space-md border border-surface-container-highest">
              <div className="h-48 rounded-lg overflow-hidden relative">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBs0ibRvRVXOCWOBGRgRjgbY0GUceXXZxwOsqXBDQBmFsfjKagNZnJzhQgIlhD0p0weYWwC2NEMat5dQrIDWX3aJYfiyj3BAjvKCbwrUPs_M0d9xpDZEnnPfCsFJVHrHLtyPwyGAI98M_ymQvQVblDUHTiUATIG0gAfu1XqCw2N37pOl-bEfneQcvNeYxHkGADenxLvEKEFelQ1IjnvkohTtqemW_aqmcij-jod7i8')`,
                  }}
                ></div>
                <span className="absolute top-space-xs right-space-xs bg-surface-container-lowest/80 px-space-xs py-0.5 rounded font-label-mono text-label-mono text-primary">折射率：1.770 藍寶石</span>
              </div>
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-caps text-label-caps text-primary uppercase">研究項目 C</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">藍寶石水晶焦散折射</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  將折射率精確校正至合成剛玉（1.770），並結合雙面奈米級抗反射薄膜干涉著色器。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Process & Development Stages */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl">
        <div className="flex flex-col gap-space-xl">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-mono text-label-mono text-primary uppercase">04 // 製作流程管線</span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase">
              開發與製作四階段
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              完整呈現從基礎 CAD 拓撲藍圖至光譜照明合成的四大技術演進階段。
            </p>
          </div>

          <div className="flex flex-col gap-space-lg">
            {/* Stage 01 */}
            <div className="bg-surface-container-low rounded-xl p-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center shadow-lg border border-surface-container-highest">
              <div className="lg:col-span-5 flex flex-col gap-space-sm">
                <span className="font-label-mono text-label-mono text-primary">階段 01 / 拓撲基礎</span>
                <h4 className="font-headline-md text-headline-md text-on-surface uppercase">技術藍圖與線框規劃</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  嚴格採用純四邊面幾何架構，依據 ISO 製錶工程標準繪製初期技術藍圖，確保齒輪傳動比與齒距咬合具備真實機械邏輯。
                </p>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-mono text-label-mono">
                  <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                  <span>100% 流形四邊面，零多邊破面</span>
                </div>
              </div>
              <div className="lg:col-span-7 h-64 md:h-80 rounded-lg overflow-hidden bg-surface-container-highest">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDi902xBpDPyqrHvpdi-5i9w3G7hZW15aQ_EpoHgYia7R1aU3_Fv1WgxsV_luyu8rtF4kRXVeuH4jv4mfkrTHgBAIRnisjIoiooJ7OMGVO4T8GdPerTArSAcTZA0ioyuWcXsOU25SbQnugNLfBPHb6j4PjBulV_dG6huDB6UPKXt4sR0PWptvmwgd-c7Hanacae23U1kEnF_ZrKwFt-PDOB9Kmw2P_dQsQ55pb32AY')`,
                  }}
                ></div>
              </div>
            </div>

            {/* Stage 02 */}
            <div className="bg-surface-container-low rounded-xl p-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center shadow-lg border border-surface-container-highest">
              <div className="lg:col-span-7 h-64 md:h-80 rounded-lg overflow-hidden bg-surface-container-highest order-2 lg:order-1">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-vS5yIUoP9uBjz-G9S9NkfmtyC_isyU7UDDwXdEeMPkw-gT0kb3nCTVJBpdtebKo9R5qdAEb9PBzhI8jh2BcU0drLMHJAU_e0XxylwR09cOk8AnPj1D0dJ90WrSMWJMcNQUd8VPRTE8P8tM_tn6iCXhg7oAQTFPaIceKpRjp-T_U8mU2yQlCTLIRqSDXYJnQFs4g1CCjKUhPSy-9eV6_xy6nm5clzE6hITFDTDys')`,
                  }}
                ></div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-space-sm order-1 lg:order-2">
                <span className="font-label-mono text-label-mono text-secondary">階段 02 / 機械結構建造</span>
                <h4 className="font-headline-md text-headline-md text-on-surface uppercase">Sub-D 精密建模與裝配</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  每一道螺紋、紅寶石軸承座與倒角皆以高解析細分曲面建構，主裝配體共計 3,400 組獨立機械零件並以動態約束系統連動。
                </p>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-mono text-label-mono">
                  <span className="material-symbols-outlined text-secondary text-base">layers</span>
                  <span>動態運動約束與齒輪連動系統</span>
                </div>
              </div>
            </div>

            {/* Stage 03 */}
            <div className="bg-surface-container-low rounded-xl p-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center shadow-lg border border-surface-container-highest">
              <div className="lg:col-span-5 flex flex-col gap-space-sm">
                <span className="font-label-mono text-label-mono text-primary">階段 03 / 程序化著色</span>
                <h4 className="font-headline-md text-headline-md text-on-surface uppercase">客製 PBR 材質與 UDIM 貼圖</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  於 Substance 3D Painter 中繪製 42 組獨立 8K UDIM 象限貼圖，細緻疊加微細劃痕、指紋油脂層與手工倒角磨損質感。
                </p>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-mono text-label-mono">
                  <span className="material-symbols-outlined text-primary text-base">palette</span>
                  <span>42 組 8K UDIM 32 位元浮點貼圖組</span>
                </div>
              </div>
              <div className="lg:col-span-7 h-64 md:h-80 rounded-lg overflow-hidden bg-surface-container-highest">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuASE25CnjhCuLjRQi1kCerac1Kuj7fHhJji4nBibYYlbdDLy-QgrXXvjHAIi2ZZ3k_mb27iJ9kC5T5ebikgmFPxZMrY9z_suwMndL9HNPFn1z_QS-fpnKrH_cBNQEaTe8nSKkJQvYShGlCI4DtJ9p5ga2HOdX87rQJ1shqBRhCqC3g12enbkCGVFgdipvVm-94ZTOoAcFvm_BOBgnSqLQzKd07GoHMdsyDoyCjASFc')`,
                  }}
                ></div>
              </div>
            </div>

            {/* Stage 04 */}
            <div className="bg-surface-container-low rounded-xl p-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center shadow-lg border border-surface-container-highest">
              <div className="lg:col-span-7 h-64 md:h-80 rounded-lg overflow-hidden bg-surface-container-highest order-2 lg:order-1">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7okIGxJgh3DDIetGlKlWb_nMA1G2Ambb0IyKlxcQPlte3tXSO3qJNY8k4JiLyD-wVKkZdefM0gYym4FrVXOWgSmA1cvEmdKEJxdfjWNFM_Q0vZ3C_aGXa0jw1aEJ-tG-Le0fybWG8wJkj-NU9lYTQ2Mf6uGILCE2bkfcsokXWwrFtNJHOc4zfgNs_7ZgXLW325z_68Mm7RDlDYka-ZZpU2MJlOA_xPkPc-IP9hXo')`,
                  }}
                ></div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-space-sm order-1 lg:order-2">
                <span className="font-label-mono text-label-mono text-secondary">階段 04 / 光譜合成渲染</span>
                <h4 className="font-headline-md text-headline-md text-on-surface uppercase">Octane 棚拍布光與體積散射</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  運用 7 組獨立網格面光源、真實漸層衰減 HDRI 柔光罩與微粒大氣散射打造虛擬攝影棚，營造深邃層次與銳利輪廓光。
                </p>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-mono text-label-mono">
                  <span className="material-symbols-outlined text-secondary text-base">wb_iridescent</span>
                  <span>16,000 最大取樣數光譜路徑追蹤</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Interactive Before/After Slider */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-low/60 border-y border-surface-container-high/40">
        <ComparisonSlider />
      </section>

      {/* Section 7: 3D Model GLB / GLTF Inspection Viewport */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl">
        <div className="flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div>
              <span className="font-label-mono text-label-mono text-primary uppercase">06 // 空間資產即時檢驗</span>
              <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase mt-space-xs">
                GLB / GLTF 3D 即時互動檢視台
              </h3>
            </div>
            <span className="px-space-md py-space-xs rounded-full bg-primary-container/20 text-primary-fixed-dim font-label-caps text-label-caps uppercase self-start md:self-auto border border-primary-container/30">
              WEBGL 2.0 / PBR 引擎運作中
            </span>
          </div>

          <Turntable3D />
        </div>
      </section>

      {/* Section 8: Tools Architecture */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-low/40 border-y border-surface-container-high/40">
        <div className="flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-mono text-label-mono text-secondary uppercase">07 // 數位工具架構</span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase">
              使用工具與軟體管線架構
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
              透過 OpenUSD 跨軟體協作格式與 ACEScg 色彩管理環境，串聯多套專業軟體之整合製程。
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-space-md">
            <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm shadow-md hover:bg-surface-container-high transition-colors group border border-surface-container-highest">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">category</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface">Blender 4.2</span>
                <span className="font-label-caps text-label-caps text-primary uppercase mt-space-xs">幾何 CAD 建模</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">Sub-D 拓撲與微機械齒輪約束。</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm shadow-md hover:bg-surface-container-high transition-colors group border border-surface-container-highest">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">motion_photos_on</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface">Cinema 4D</span>
                <span className="font-label-caps text-label-caps text-secondary uppercase mt-space-xs">綁定與動態</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">程序化動態連動與攝影機運鏡編排。</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm shadow-md hover:bg-surface-container-high transition-colors group border border-surface-container-highest">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary-fixed group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">filter_tilt_shift</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface">Octane X</span>
                <span className="font-label-caps text-label-caps text-primary uppercase mt-space-xs">光譜算圖</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">無偏差 GPU 光追與薄膜色散著色器。</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm shadow-md hover:bg-surface-container-high transition-colors group border border-surface-container-highest">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary-fixed group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">texture</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface">Substance 3D</span>
                <span className="font-label-caps text-label-caps text-secondary uppercase mt-space-xs">PBR 材質貼圖</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">多象限 UDIM 繪製與各向異性貼圖。</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-md rounded-xl flex flex-col gap-space-sm shadow-md hover:bg-surface-container-high transition-colors group col-span-2 md:col-span-1 border border-surface-container-highest">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-tertiary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">movie_filter</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface">Resolve Studio</span>
                <span className="font-label-caps text-label-caps text-tertiary uppercase mt-space-xs">ACEScg 調色</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">32 位元浮點調光、光暈擴散與鏡頭光學。</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Reflection & Honors */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <span className="font-label-mono text-label-mono text-primary uppercase">08 // 技術總結與核心反思</span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase">
              技術成果與專案覆盤
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Chronos Metallic 專案最大的技術突破，在於不依賴會模糊細微倒角的傳統 AI 降噪前提下，解決深層金屬反射的微切面噪點問題。透過為各向異性拉絲金屬設計自訂重要性採樣著色器，使 4K 單幀算圖時間大幅縮短 44%，同時完整保留極致銳利的高光表現。
            </p>
            <div className="flex flex-col gap-space-sm pt-space-xs">
              <div className="flex items-start gap-space-sm bg-surface-container-low p-space-md rounded-lg border border-surface-container-highest">
                <span className="material-symbols-outlined text-primary text-xl">speed</span>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface">算圖效能最佳化指標</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">透過密集實例化群組與客製網格壓縮技術，將顯存消耗由 26GB 降至 14.2GB VRAM。</p>
                </div>
              </div>
              <div className="flex items-start gap-space-sm bg-surface-container-low p-space-md rounded-lg border border-surface-container-highest">
                <span className="material-symbols-outlined text-secondary text-xl">verified</span>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface">製錶機構真實性校驗</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">諮詢瑞士資深製錶師建議，確保擒縱輪齒比與擺輪慣性配重符合真實天文台認證規範。</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-space-md bg-surface-container-low p-space-lg rounded-xl shadow-xl border border-surface-container-highest">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-primary text-lg">military_tech</span>
              <span className="font-label-mono text-label-mono text-primary uppercase">精選榮譽認證</span>
            </div>
            <h4 className="font-headline-md text-headline-md text-on-surface uppercase">
              國際設計獎項肯定
            </h4>
            <div className="flex flex-col divide-y divide-surface-container-highest">
              <div className="py-space-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface">Behance 編輯精選</span>
                  <span className="font-label-mono text-label-mono text-on-surface-variant">動態圖像與 3D 建模精選欄目</span>
                </div>
                <span className="px-space-sm py-space-xs rounded bg-primary-container/20 text-primary-fixed-dim font-label-caps text-label-caps">2024</span>
              </div>
              <div className="py-space-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface">ArtStation 熱門榜首 #1</span>
                  <span className="font-label-mono text-label-mono text-on-surface-variant">全球 3D 硬表面設計類別</span>
                </div>
                <span className="px-space-sm py-space-xs rounded bg-secondary-container/40 text-secondary font-label-caps text-label-caps">第 34 週</span>
              </div>
              <div className="py-space-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface">Render Weekly 特選作品</span>
                  <span className="font-label-mono text-label-mono text-on-surface-variant">Grand Master 挑戰賽優勝</span>
                </div>
                <span className="px-space-sm py-space-xs rounded bg-surface-container-highest text-on-surface font-label-caps text-label-caps">優勝</span>
              </div>
            </div>
            <div className="mt-auto pt-space-md">
              <button 
                onClick={() => alert("完整媒體報導資料包已收錄於客戶檔案庫。")}
                className="w-full py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-space-xs text-on-surface font-label-mono text-label-mono uppercase shadow-sm border border-surface-container-high"
              >
                <span className="material-symbols-outlined text-primary text-sm">open_in_new</span>
                <span>檢視完整媒體報導資料包</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Previous / Next Project Navigation */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-lowest border-t border-surface-container-high/40">
        <div className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-label-mono text-on-surface-variant uppercase">切換作品檔案</span>
            <button
              onClick={() => {
                onNavigate('work');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-label-caps text-label-caps text-primary hover:underline uppercase flex items-center gap-space-xs focus:outline-none"
            >
              <span>瀏覽全部作品</span>
              <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            <button
              onClick={() => {
                onNavigate('work');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative rounded-xl overflow-hidden bg-surface-container-low p-space-lg shadow-lg flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:bg-surface-container-high border border-surface-container-highest text-left"
            >
              <div className="flex items-center justify-between text-on-surface-variant font-label-mono text-label-mono">
                <span className="flex items-center gap-space-xs text-primary group-hover:-translate-x-1 transition-transform">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  <span>上一件專案 // 01</span>
                </span>
                <span className="font-label-caps text-label-caps uppercase text-outline">賽博科技視覺</span>
              </div>
              <div className="flex flex-col gap-space-xs mt-space-md">
                <h4 className="font-headline-lg text-headline-lg text-on-surface uppercase group-hover:text-primary transition-colors">
                  新東京 2099
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  氛圍賽博龐克巨型都市世界觀建構與程序化建築視覺。
                </p>
              </div>
              <div className="mt-space-md flex items-center gap-space-xs font-label-caps text-label-caps text-outline group-hover:text-on-surface uppercase">
                <span>探索製作過程</span>
                <span className="w-8 h-px bg-surface-container-highest group-hover:w-12 transition-all"></span>
              </div>
            </button>

            <button
              onClick={() => {
                onNavigate('work');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative rounded-xl overflow-hidden bg-surface-container-low p-space-lg shadow-lg flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:bg-surface-container-high border border-surface-container-highest text-left"
            >
              <div className="flex items-center justify-between text-on-surface-variant font-label-mono text-label-mono">
                <span className="font-label-caps text-label-caps uppercase text-outline">神經視覺藝術</span>
                <span className="flex items-center gap-space-xs text-secondary group-hover:translate-x-1 transition-transform">
                  <span>下一件專案 // 03</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
              <div className="flex flex-col gap-space-xs mt-space-md">
                <h4 className="font-headline-lg text-headline-lg text-on-surface uppercase group-hover:text-secondary transition-colors">
                  突觸回響
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  仿生機械神經突觸數據視覺與音訊互動生成式畫布。
                </p>
              </div>
              <div className="mt-space-md flex items-center justify-end gap-space-xs font-label-caps text-label-caps text-outline group-hover:text-on-surface uppercase">
                <span className="w-8 h-px bg-surface-container-highest group-hover:w-12 transition-all"></span>
                <span>探索製作過程</span>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
