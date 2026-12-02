import React from 'react';
import { MILESTONES } from '../data/portfolioData';
import { PageType } from '../types';
import avatarImg from '../assets/123.jpg';

interface AboutViewProps {
  onNavigate: (page: PageType) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full">
      {/* Editorial Hero */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-secondary-container/20 blur-[130px] pointer-events-none"></div>
        <div className="absolute top-1/3 -right-24 w-[32rem] h-[32rem] rounded-full bg-primary-container/10 blur-[150px] pointer-events-none"></div>

        <section className="w-full px-4 md:px-margin-desktop py-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-gutter-desktop items-center">
            {/* Left: Portrait Frame & Cyber Glass Halo */}
            <div className="lg:col-span-5 relative group max-w-md mx-auto lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-secondary via-primary-container/40 to-transparent rounded-full opacity-60 blur-xl group-hover:opacity-100 group-hover:blur-2xl transition-all duration-700"></div>
              <div className="relative aspect-square w-full rounded-full overflow-hidden bg-surface-container-lowest shadow-[0_20px_50px_rgba(15,23,42,0.14)] border border-surface-container-highest">
                <img
                  alt="林毓庭 LIN 大頭照"
                  className="w-full h-full object-cover object-top transition-all duration-700 scale-100 hover:scale-105"
                  src={avatarImg}
                />
              </div>

              {/* Floating Telemetry Capsule */}
              <div className="absolute -bottom-4 right-4 md:right-8 bg-surface-container-lowest/95 backdrop-blur-xl px-space-md py-space-sm rounded-full shadow-[0_10px_30px_rgba(15,23,42,0.12)] flex items-center gap-space-sm border border-surface-container-highest">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-ping"></span>
                <span className="font-label-mono text-label-mono text-primary tracking-wider uppercase">
                  角色定位：2D / 3D 視覺總監
                </span>
              </div>
            </div>

            {/* Right: Bio Statement & Typography Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-space-sm mb-space-sm">
                <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
                  個人簡介 / ABOUT PROFILE
                </span>
                <div className="h-px w-16 bg-surface-container-highest"></div>
                <span className="font-label-mono text-label-mono text-on-surface-variant">
                  關於我
                </span>
              </div>
              <h2 className="font-headline-lg md:font-headline-xl text-3xl md:text-headline-xl text-on-surface uppercase mb-space-xs tracking-tight">
                創意視覺設計師
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-fixed to-secondary">
                  &amp; 2D / 3D 數位藝術家
                </span>
              </h2>
              <p className="font-body-xl text-body-xl text-on-surface-variant mb-space-lg leading-relaxed font-light">
                跨越二維平面與三維空間的視覺創作者，持續探索維度與感官設計的邊界。
              </p>

              {/* Bilingual Core Philosophy Block */}
              <div className="relative bg-surface-container/60 backdrop-blur-md p-space-lg rounded-xl mb-space-lg shadow-xl border border-surface-container-highest">
                <div className="absolute -left-1 top-4 bottom-4 w-1 bg-gradient-to-b from-primary-container to-secondary-container rounded-full"></div>
                <p className="font-body-md text-body-md text-on-surface leading-loose tracking-wide">
                  我是一位專注於視覺設計與數位創作的 Creative Designer，致力於探索 2D 平面設計與 3D 視覺藝術之間的可能性。透過不同媒材、設計技術與創作方式，將想法轉化為具有視覺張力與獨特風格的作品。我相信設計不只是視覺呈現，更是一種傳遞想法、情感與故事的方式。
                </p>
              </div>

              {/* Quick Metric Badges */}
              <div className="grid grid-cols-3 gap-space-sm text-left">
                <div className="bg-surface-container-low p-space-sm rounded-lg border border-surface-container-highest">
                  <span className="font-label-mono text-label-mono text-primary block">實務資歷</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface">8+ 年</span>
                </div>
                <div className="bg-surface-container-low p-space-sm rounded-lg border border-surface-container-highest">
                  <span className="font-label-mono text-label-mono text-secondary block">專精領域</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface">2D / 3D / 互動</span>
                </div>
                <div className="bg-surface-container-low p-space-sm rounded-lg border border-surface-container-highest">
                  <span className="font-label-mono text-label-mono text-primary-fixed-dim block">工作室據點</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface">台北 / 全球</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Asymmetric Bento Grid (Philosophy & Directions) */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-lowest/50 border-y border-surface-container-high/40">
        <div className="mb-space-lg flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
          <div>
            <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">
              創作核心範式
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface uppercase mt-space-xs">
              核心思維與創作向度
            </h3>
          </div>
          <p className="font-label-mono text-label-mono text-on-surface-variant">
            跨維度視覺同步 // 02
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
          {/* Philosophy Card 1 */}
          <div className="md:col-span-4 bg-surface-container-low hover:bg-surface-container p-space-lg rounded-xl shadow-lg transition-all duration-300 flex flex-col justify-between group border border-surface-container-highest">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary mb-space-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-headline-sm">architecture</span>
              </div>
              <span className="font-label-mono text-label-mono text-on-surface-variant block mb-space-xs">
                01 / 工藝準則
              </span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                嚴謹工藝
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                對幾何拓撲結構、程序化 UV 展開與光學真實度秉持極致要求，將微米級細節化為具紀念碑感的數位視覺張力。
              </p>
            </div>
            <div className="pt-space-md flex items-center gap-space-xs text-primary font-label-mono text-label-mono">
              <span>微米級精準堅持</span>
              <span className="material-symbols-outlined text-body-sm">arrow_forward</span>
            </div>
          </div>

          {/* Philosophy Card 2 */}
          <div className="md:col-span-4 bg-surface-container-low hover:bg-surface-container p-space-lg rounded-xl shadow-lg transition-all duration-300 flex flex-col justify-between group border border-surface-container-highest">
            <div>
              <div className="w-10 h-10 rounded-lg bg-secondary-container/50 flex items-center justify-center text-secondary mb-space-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-headline-sm">all_inclusive</span>
              </div>
              <span className="font-label-mono text-label-mono text-on-surface-variant block mb-space-xs">
                02 / 維度連結
              </span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                跨維度敘事
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                打破平面印刷排版與動態空間運算之間的界線，讓平面圖形語彙與空間光影雕塑流暢共生。
              </p>
            </div>
            <div className="pt-space-md flex items-center gap-space-xs text-secondary font-label-mono text-label-mono">
              <span>跨媒材混合形體</span>
              <span className="material-symbols-outlined text-body-sm">arrow_forward</span>
            </div>
          </div>

          {/* Philosophy Card 3 */}
          <div className="md:col-span-4 bg-surface-container-low hover:bg-surface-container p-space-lg rounded-xl shadow-lg transition-all duration-300 flex flex-col justify-between group border border-surface-container-highest">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary mb-space-md group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-headline-sm">code_blocks</span>
              </div>
              <span className="font-label-mono text-label-mono text-on-surface-variant block mb-space-xs">
                03 / 減法美學
              </span>
              <h4 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                極簡生成
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                去除多餘的視覺雜訊，以純粹塊面造型、程序化幾何與有意識的留白空間，營造呼吸感與高度聚焦。
              </p>
            </div>
            <div className="pt-space-md flex items-center gap-space-xs text-primary font-label-mono text-label-mono">
              <span>量體與留白的平衡</span>
              <span className="material-symbols-outlined text-body-sm">arrow_forward</span>
            </div>
          </div>

          {/* Creative Vector Channels Hub */}
          <div className="md:col-span-12 bg-surface-container p-space-lg md:p-space-xl rounded-xl shadow-xl mt-space-sm border border-surface-container-highest">
            <div className="flex items-center gap-space-xs mb-space-md">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
                創作方向矩陣
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
              <div className="p-space-md bg-surface-container-high rounded-lg flex flex-col justify-between border border-surface-container-highest">
                <div>
                  <span className="font-label-mono text-label-mono text-secondary mb-space-xs block">向度 // A</span>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">程序化 3D 美學</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">細分曲面建模、Houdini 程序化節點與寫實表面材質建構。</p>
                </div>
                <span className="mt-space-md font-label-mono text-label-mono text-on-surface-variant">C4D / OCTANE / BLENDER</span>
              </div>
              <div className="p-space-md bg-surface-container-high rounded-lg flex flex-col justify-between border border-surface-container-highest">
                <div>
                  <span className="font-label-mono text-label-mono text-primary mb-space-xs block">向度 // B</span>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">前衛字體與編排</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">編輯出版系統、雙語結構化排版與客製化展示字型設計。</p>
                </div>
                <span className="mt-space-md font-label-mono text-label-mono text-on-surface-variant">GLYPHS / 瑞士網格系統</span>
              </div>
              <div className="p-space-md bg-surface-container-high rounded-lg flex flex-col justify-between border border-surface-container-highest">
                <div>
                  <span className="font-label-mono text-label-mono text-secondary mb-space-xs block">向度 // C</span>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">動態品牌識別</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">動態視覺系統、程序化品牌行為與流體物理動態識別。</p>
                </div>
                <span className="mt-space-md font-label-mono text-label-mono text-on-surface-variant">AFTER EFFECTS / TOUCHDESIGNER</span>
              </div>
              <div className="p-space-md bg-surface-container-high rounded-lg flex flex-col justify-between border border-surface-container-highest">
                <div>
                  <span className="font-label-mono text-label-mono text-primary mb-space-xs block">向度 // D</span>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">即時空間視覺展示</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">互動投影映射、建築級 LED 空間裝置與沉浸式即時運算場景。</p>
                </div>
                <span className="mt-space-md font-label-mono text-label-mono text-on-surface-variant">UNREAL ENGINE 5 / WEBGL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Background & Milestones */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-gutter-desktop">
          {/* Left Title & Summary */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
                經歷實績
              </span>
              <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase mt-space-xs mb-space-md">
                經歷里程碑
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-space-lg">
                擁有 8 年以上跨領域實務經驗，主導數位藝術工作室、設計事務所與跨國科技品牌的視覺敘事與空間品牌塑造。
              </p>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl border border-surface-container-highest">
              <span className="font-label-caps text-label-caps text-secondary uppercase block mb-space-xs">
                國際參展與獲獎認證
              </span>
              <ul className="space-y-space-xs font-label-mono text-label-mono text-on-surface-variant">
                <li className="flex items-center justify-between">
                  <span>[2024] Ars Electronica 林茲電子藝術節入圍</span> <span className="text-primary">奧地利林茲</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>[2023] 東京數位藝術沙龍展</span> <span className="text-primary">日本東京</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>[2022] 台北數位藝術節特展</span> <span className="text-primary">台灣台北</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>[2021] Awwwards 每日最佳網站</span> <span className="text-primary">國際線上獎項</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Timeline Stream */}
          <div className="lg:col-span-8 flex flex-col gap-space-md">
            {MILESTONES.map((item, idx) => (
              <div
                key={idx}
                className="bg-surface-container-low hover:bg-surface-container p-space-lg rounded-xl shadow-md transition-all duration-300 flex flex-col md:flex-row md:items-start justify-between gap-space-md border border-surface-container-highest"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-space-sm mb-space-xs">
                    {item.isCurrent && (
                      <span className="px-space-xs py-0.5 rounded bg-primary-container/25 text-primary font-label-caps text-label-caps border border-primary/30">
                        目前任職
                      </span>
                    )}
                    <span className="font-label-mono text-label-mono text-on-surface-variant">
                      {item.period}
                    </span>
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface">
                    {item.role}
                  </h4>
                  <p className="font-body-sm text-body-sm text-secondary mb-space-xs">
                    {item.company}
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
                <div className="font-label-mono text-label-mono text-on-surface-variant shrink-0">
                  {item.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inspirations & Studio Equipment Matrix */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl bg-surface-container-lowest border-t border-surface-container-high/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg lg:gap-gutter-desktop">
          {/* Inspirations */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-space-xs mb-space-xs">
              <span className="material-symbols-outlined text-secondary text-headline-sm">neurology</span>
              <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase">
                靈感之源
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface uppercase mb-space-md">
              次文化與跨領域交會
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
              創意往往誕生於粗獷建築量體、精密機械製錶工藝與模組化合成器聲頻的碰撞之間。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
              <div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm border border-surface-container-highest">
                <span className="material-symbols-outlined text-primary text-headline-sm">apartment</span>
                <div>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface text-body-md">粗獷主義建築</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">清水模混凝土質感、巨型尺度比例與永恆幾何結構。</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm border border-surface-container-highest">
                <span className="material-symbols-outlined text-secondary text-headline-sm">precision_manufacturing</span>
                <div>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface text-body-md">機械製錶工藝</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">陀飛輪擒縱機構、齒輪精密咬合與微型機械工程。</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm border border-surface-container-highest">
                <span className="material-symbols-outlined text-primary text-headline-sm">equalizer</span>
                <div>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface text-body-md">模組合成器聲響</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Eurorack 控制電壓、諧波失真與跳線循環的律動。</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm border border-surface-container-highest">
                <span className="material-symbols-outlined text-secondary text-headline-sm">movie_filter</span>
                <div>
                  <h5 className="font-headline-sm text-headline-sm text-on-surface text-body-md">科幻與賽博龐克</h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">復古未來主義光影語彙與前瞻硬體介面美學。</p>
                </div>
              </div>
            </div>
          </div>

          {/* Workstation Rig Deck */}
          <div className="lg:col-span-6 flex flex-col justify-between mt-space-lg lg:mt-0">
            <div>
              <div className="flex items-center gap-space-xs mb-space-xs">
                <span className="material-symbols-outlined text-primary text-headline-sm">memory</span>
                <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
                  創作硬體環境
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface uppercase mb-space-md">
                工作站與運算規格
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                專為零妥協即時視窗模擬、8K 多象限 UDIM 算圖與流暢數位繪圖反應打造之專業創作工作站。
              </p>
            </div>

            <div className="bg-surface-container p-space-lg rounded-xl shadow-xl space-y-space-md border border-surface-container-highest">
              <div className="flex items-center justify-between pb-space-sm bg-surface-container-high/40 p-space-sm rounded border border-surface-container-high">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-primary text-headline-sm">desktop_windows</span>
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block uppercase">主力運算工作站</span>
                    <span className="font-body-md text-body-md text-on-surface font-semibold">AMD Threadripper PRO 5975WX // 128GB ECC</span>
                  </div>
                </div>
                <span className="font-label-mono text-label-mono text-primary font-bold">64 執行緒</span>
              </div>

              <div className="flex items-center justify-between pb-space-sm bg-surface-container-high/40 p-space-sm rounded border border-surface-container-high">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-headline-sm">developer_board</span>
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block uppercase">GPU 算圖加速</span>
                    <span className="font-body-md text-body-md text-on-surface font-semibold">雙張 NVIDIA RTX 4090（總計 48GB VRAM）</span>
                  </div>
                </div>
                <span className="font-label-mono text-label-mono text-secondary font-bold">CUDA / OPTIX</span>
              </div>

              <div className="flex items-center justify-between pb-space-sm bg-surface-container-high/40 p-space-sm rounded border border-surface-container-high">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-primary-fixed-dim text-headline-sm">draw</span>
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block uppercase">繪圖顯示設備</span>
                    <span className="font-body-md text-body-md text-on-surface font-semibold">Wacom Cintiq Pro 27 &amp; 校色 DCI-P3 4K 螢幕</span>
                  </div>
                </div>
                <span className="font-label-mono text-label-mono text-primary-fixed-dim font-bold">99% ADOBE RGB</span>
              </div>

              <div className="flex items-center justify-between bg-surface-container-high/40 p-space-sm rounded border border-surface-container-high">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-tertiary text-headline-sm">dns</span>
                  <div>
                    <span className="font-label-caps text-label-caps text-on-surface-variant block uppercase">高速區域儲存叢集</span>
                    <span className="font-body-md text-body-md text-on-surface font-semibold">10GbE Synology NAS（120TB RAID-6 陣列）</span>
                  </div>
                </div>
                <span className="font-label-mono text-label-mono text-on-surface-variant font-bold">NVME 快取</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Horizon CTA */}
      <section className="w-full px-4 md:px-margin-desktop py-space-xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low p-space-lg md:p-space-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-lg border border-surface-container-highest">
          <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-space-xs mb-space-xs">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
                準備好迎接高維度視覺專案
              </span>
            </div>
            <h3 className="font-headline-lg text-headline-lg text-on-surface uppercase mb-space-xs">
              一起打造您的下一個視覺計畫
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              開放全球品牌委託、空間視覺識別設計與技術藝術指導合作。
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-space-md shrink-0">
            <button
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-space-lg py-space-sm rounded-lg bg-primary-container text-on-primary-container font-headline-sm text-headline-sm uppercase hover:shadow-[0_0_24px_rgba(0,240,255,0.4)] hover:-translate-y-0.5 transition-all flex items-center gap-space-xs"
            >
              <span>立即聯絡洽談</span>
              <span className="material-symbols-outlined text-body-xl">arrow_forward</span>
            </button>
            <button
              onClick={() => alert("PDF 格式履歷已準備就緒。")}
              className="px-space-md py-space-sm rounded-lg bg-surface-container-highest text-on-surface hover:text-primary hover:bg-surface-bright transition-all font-body-md text-body-md flex items-center gap-space-xs border border-surface-container-high"
            >
              <span className="material-symbols-outlined text-body-md">download</span>
              <span>下載個人履歷 [PDF]</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
