import type {ChapterSpec} from './types';

// 第3章（台本 3001〜3078）C3-00〜C3-35
// 右下の出典は、台本が名前や条件（大学名・人数・睡眠時間・日数）で特定できる研究で、論文を確かめられたものだけに出す。
// 2025年末の約2万7,500人の脳MRI研究・寝だめで借金が返せない研究・寝酒の数値・2025年の飲酒の大規模分析・スマホで1時間半・喫煙で約4割・規則正しさの大規模研究は、
// 台本が研究を名指ししていないか、論文を1本に確実に特定できていないので出典を出さない。
export const chapter03: ChapterSpec = {
  key: '3',
  label: 'CH.03　土台①「睡眠」',
  scenes: [
    {id: 'C3-00', from: '0001', scene: 'C3Title', parts: ['ChapterTitle']},
    {id: 'C3-01', from: '3001', scene: 'C3Order', parts: [], transition: 'fade'},
    {id: 'C3-02', from: '3003', scene: 'C3Reverse', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C3-03', from: '3006', scene: 'C3Three', parts: [], transition: 'fade'},
    {id: 'C3-04', from: '3007', scene: 'C3Chicago', parts: ['DataChart'], source: 'Spiegel et al., 2004（シカゴ大学）', transition: 'slide'},
    {id: 'C3-05', from: '3009', scene: 'C3Midnight', parts: ['DataChart'], source: 'Spaeth et al., 2013（ペンシルベニア大学）', transition: 'fade'},
    {id: 'C3-06', from: '3010', scene: 'C3Brake', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C3-07', from: '3011', scene: 'C3Airway', parts: ['BodyScanMap', 'DataChart'], source: 'Peppard et al., 2000（ウィスコンシン睡眠コホート）', transition: 'slide'},
    {id: 'C3-08', from: '3013', scene: 'C3Japan', parts: ['DataChart'], source: 'Nakayama-Ashida et al., 2008（日本の男性勤労者）', transition: 'fade'},
    {id: 'C3-09', from: '3014', scene: 'C3Loop', parts: [], transition: 'fade'},
    {id: 'C3-10', from: '3015', scene: 'C3Thin', parts: ['MythVsFact', 'DataChart'], source: 'Irwin et al., 2016（メタ分析）', transition: 'slide'},
    {id: 'C3-11', from: '3017', scene: 'C3BrainAge', parts: ['DataChart', 'BodyScanMap'], transition: 'fade'},
    {id: 'C3-12', from: '3019', scene: 'C3Sweden', parts: ['StudyCard'], source: 'Sundelin et al., 2017（カロリンスカ研究所）', transition: 'fade'},
    {id: 'C3-13', from: '3020', scene: 'C3Hormone', parts: ['HormoneBadge', 'BrainMap', 'DataChart'], source: 'Leproult & Van Cauter, 2011（シカゴ大学）', transition: 'slide'},
    {id: 'C3-14', from: '3023', scene: 'C3Date', parts: [], transition: 'fade'},
    {id: 'C3-15', from: '3026', scene: 'C3Talk', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C3-16', from: '3030', scene: 'C3Verdict', parts: [], transition: 'slide'},
    {id: 'C3-17', from: '3032', scene: 'C3Check', parts: ['SelfCheckCard'], transition: 'fade'},
    {id: 'C3-18', from: '3037', scene: 'C3Clinic', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C3-19', from: '3038', scene: 'C3Trash', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C3-20', from: '3039', scene: 'C3Deep', parts: ['DataChart', 'HormoneBadge'], source: 'Van Cauter et al., 2000（シカゴ大学）', transition: 'fade'},
    {id: 'C3-21', from: '3042', scene: 'C3JetLag', parts: ['DataChart'], transition: 'slide'},
    {id: 'C3-22', from: '3045', scene: 'C3Monday', parts: ['DataChart'], transition: 'fade'},
    {id: 'C3-23', from: '3047', scene: 'C3Rule', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C3-24', from: '3050', scene: 'C3Nap', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C3-25', from: '3053', scene: 'C3Night', parts: [], transition: 'fade'},
    {id: 'C3-26', from: '3055', scene: 'C3NgPhone', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C3-27', from: '3058', scene: 'C3NgFuton', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C3-28', from: '3060', scene: 'C3Fix', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C3-29', from: '3064', scene: 'C3Six', parts: ['ProtocolList', 'DataChart'], transition: 'slide'},
    {id: 'C3-30', from: '3066', scene: 'C3Alcohol', parts: ['DataChart'], transition: 'slide'},
    {id: 'C3-31', from: '3069', scene: 'C3Late', parts: ['DataChart'], transition: 'slide'},
    {id: 'C3-32', from: '3071', scene: 'C3Bath', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C3-33', from: '3073', scene: 'C3Smoke', parts: ['DataChart'], transition: 'slide'},
    {id: 'C3-34', from: '3074', scene: 'C3Regular', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C3-35', from: '3077', scene: 'C3Start', parts: ['ChapterTitle'], transition: 'fade'},
  ],
};
