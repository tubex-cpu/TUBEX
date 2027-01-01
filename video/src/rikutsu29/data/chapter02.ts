import type {ChapterSpec} from './types';

// 第2章 出口の科学「臭い」の正体と完全消臭（C2-00〜C2-34）
// 右下の出典は、台本が名前を出している研究で、論文を特定できたものだけに出す。
// ベルン大学の「Tシャツ実験」＝ Wedekind et al., 1995（Proceedings of the Royal Society B）。
// 「2026年の最新実験」（心拍数）・「最新の複数文化圏の調査」・緑茶カテキンの研究・電子タバコの口臭リスク約1.6倍・歯ブラシで約6割は、
// 論文を特定できていないので出典を出さない。
export const chapter02: ChapterSpec = {
  key: '2',
  label: 'CH.02　出口の科学「臭い」',
  scenes: [
    {id: 'C2-00', from: '0001', scene: 'C2Title', parts: ['ChapterTitle']},
    {id: 'C2-01', from: '2001', scene: 'C2Filter', parts: ['BrainMap'], transition: 'fade'},
    {id: 'C2-02', from: '2005', scene: 'C2Route', parts: ['BrainMap', 'DataChart'], transition: 'slide'},
    {id: 'C2-03', from: '2007', scene: 'C2Race', parts: [], transition: 'fade'},
    {id: 'C2-04', from: '2008', scene: 'C2Memory', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C2-05', from: '2010', scene: 'C2Tshirt', parts: ['MythVsFact'], source: 'Wedekind et al., 1995（ベルン大学）', transition: 'slide'},
    {id: 'C2-06', from: '2012', scene: 'C2Heart', parts: [], transition: 'fade'},
    {id: 'C2-07', from: '2014', scene: 'C2Shutter', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-08', from: '2016', scene: 'C2Counter', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C2-09', from: '2019', scene: 'C2Heat', parts: ['BodyScanMap'], transition: 'slide'},
    {id: 'C2-10', from: '2022', scene: 'C2Coffee', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-11', from: '2026', scene: 'C2Folder', parts: [], transition: 'fade'},
    {id: 'C2-12', from: '2027', scene: 'C2Adapt', parts: ['DataChart'], transition: 'fade'},
    {id: 'C2-13', from: '2031', scene: 'C2Gap', parts: ['DataChart'], transition: 'slide'},
    {id: 'C2-14', from: '2035', scene: 'C2Pillow', parts: ['SelfCheckCard', 'ProtocolList'], transition: 'fade'},
    {id: 'C2-15', from: '2039', scene: 'C2Tissue', parts: ['SelfCheckCard', 'BodyScanMap'], transition: 'slide'},
    {id: 'C2-16', from: '2041', scene: 'C2Four', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C2-17', from: '2042', scene: 'C2Middle', parts: ['BodyScanMap', 'DataChart'], transition: 'slide'},
    {id: 'C2-18', from: '2047', scene: 'C2Gas', parts: ['BodyScanMap'], transition: 'slide'},
    {id: 'C2-19', from: '2052', scene: 'C2Teeth', parts: ['DataChart'], transition: 'slide'},
    {id: 'C2-20', from: '2056', scene: 'C2Mouth', parts: ['DataChart'], transition: 'fade'},
    {id: 'C2-21', from: '2061', scene: 'C2Fabric', parts: [], transition: 'slide'},
    {id: 'C2-22', from: '2066', scene: 'C2NgPerfume', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C2-23', from: '2070', scene: 'C2Natural', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C2-24', from: '2072', scene: 'C2Towel', parts: ['MythVsFact', 'ProtocolList'], transition: 'slide'},
    {id: 'C2-25', from: '2077', scene: 'C2Mint', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C2-26', from: '2080', scene: 'C2Oral', parts: ['ProtocolList', 'DataChart'], transition: 'fade'},
    {id: 'C2-27', from: '2083', scene: 'C2Rule6', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C2-28', from: '2086', scene: 'C2Rule7', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-29', from: '2088', scene: 'C2Rule8', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-30', from: '2090', scene: 'C2Rule9', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-31', from: '2092', scene: 'C2ResetIntro', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C2-32', from: '2094', scene: 'C2ResetA', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-33', from: '2096', scene: 'C2ResetB', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C2-34', from: '2100', scene: 'C2Next', parts: ['MythVsFact', 'ChapterTitle'], transition: 'fade'},
  ],
};
