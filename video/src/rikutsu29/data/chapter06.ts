import type {ChapterSpec} from './types';

// 第6章（C6-00〜C6-21）視覚の最終関門「毛髪と育毛」の最新科学
// 右下の出典は、台本が名前を出している研究で、論文を特定できたものだけに出す。
// 2025年の女性1,000人調査・3パターン比較の研究・2025〜2026年の統合分析は、論文を特定できていないので出典を出さない。
const HOPKINS = 'Bater et al., 2016（ジョンズ・ホプキンス大学）';
export const chapter06: ChapterSpec = {
  key: '6',
  label: 'CH.06　視覚の最終関門「毛髪」',
  scenes: [
    {id: 'C6-00', from: '0001', scene: 'C6Title', parts: ['ChapterTitle']},
    {id: 'C6-01', from: '6001', scene: 'C6LastPart', parts: [], transition: 'fade'},
    {id: 'C6-02', from: '6003', scene: 'C6Survey', parts: ['DataChart'], transition: 'slide'},
    {id: 'C6-03', from: '6004', scene: 'C6Couple', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C6-04', from: '6006', scene: 'C6Hopkins', parts: ['DataChart'], source: HOPKINS, transition: 'slide'},
    {id: 'C6-05', from: '6008', scene: 'C6ThreeTypes', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C6-06', from: '6011', scene: 'C6Truth', parts: [], transition: 'fade'},
    {id: 'C6-07', from: '6012', scene: 'C6Crown', parts: ['SelfCheckCard'], transition: 'slide'},
    {id: 'C6-08', from: '6016', scene: 'C6DHT', parts: ['HormoneBadge'], transition: 'fade'},
    {id: 'C6-09', from: '6017', scene: 'C6Risk', parts: ['DataChart'], transition: 'fade'},
    {id: 'C6-10', from: '6019', scene: 'C6Foundation', parts: [], transition: 'fade'},
    {id: 'C6-11', from: '6020', scene: 'C6NextGen', parts: [], transition: 'slide'},
    {id: 'C6-12', from: '6022', scene: 'C6Protect', parts: [], transition: 'fade'},
    {id: 'C6-13', from: '6024', scene: 'C6NG28', parts: ['MythVsFact', 'DataChart'], transition: 'slide'},
    {id: 'C6-14', from: '6029', scene: 'C6NG29', parts: ['DataChart'], transition: 'slide'},
    {id: 'C6-15', from: '6034', scene: 'C6NG30', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C6-16', from: '6038', scene: 'C6Step1', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C6-17', from: '6042', scene: 'C6Step2', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C6-18', from: '6045', scene: 'C6Salon', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C6-19', from: '6048', scene: 'C6Order1', parts: [], transition: 'fade'},
    {id: 'C6-20', from: '6050', scene: 'C6Order2', parts: [], transition: 'fade'},
    {id: 'C6-21', from: '6051', scene: 'C6Order3', parts: ['ChapterTitle'], transition: 'fade'},
  ],
};
