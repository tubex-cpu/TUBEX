import type {ChapterSpec} from './types';

// 第7章（最終章）C7-00〜C7-23 ＋ 固定の締め（EndFixed）
// 右下の出典は、台本が名前を出している研究で、論文を特定できたものだけに出す。
// 「平均66日」（ロンドン大学）＝ Lally et al., 2010。
// 霊長類学者のチンパンジー研究・イギリスの男性約8,800人×14年の研究・厚生労働省のデータは、論文・資料を特定できていないので出典を出さない。
export const chapter07: ChapterSpec = {
  key: '7',
  label: 'CH.07　完全統合プロトコル',
  scenes: [
    {id: 'C7-00', from: '0001', scene: 'C7Title', parts: ['ChapterTitle']},
    {id: 'C7-01', from: '7001', scene: 'C7Recap', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C7-02', from: '7004', scene: 'C7SchedMap', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C7-03', from: '7005', scene: 'C7Morning', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C7-04', from: '7011', scene: 'C7Noon', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C7-05', from: '7016', scene: 'C7EveningA', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C7-06', from: '7021', scene: 'C7EveningB', parts: ['ProtocolList', 'DataChart'], transition: 'fade'},
    {id: 'C7-07', from: '7024', scene: 'C7Sleep', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C7-08', from: '7028', scene: 'C7Perfect', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C7-09', from: '7033', scene: 'C7Week', parts: ['DataChart'], transition: 'fade'},
    {id: 'C7-10', from: '7036', scene: 'C7Recovery', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C7-11', from: '7042', scene: 'C7FuelIntro', parts: ['DataChart', 'MythVsFact'], transition: 'fade'},
    {id: 'C7-12', from: '7046', scene: 'C7Temptation', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C7-13', from: '7050', scene: 'C7Chimp', parts: ['DataChart'], transition: 'slide'},
    {id: 'C7-14', from: '7053', scene: 'C7Britain', parts: ['DataChart'], transition: 'fade'},
    {id: 'C7-15', from: '7054', scene: 'C7Switch', parts: ['DataChart'], transition: 'fade'},
    {id: 'C7-16', from: '7056', scene: 'C7Smile', parts: ['BodyScanMap', 'DataChart'], transition: 'slide'},
    {id: 'C7-17', from: '7060', scene: 'C7Change', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C7-18', from: '7063', scene: 'C7Life', parts: ['DataChart'], transition: 'slide'},
    {id: 'C7-19', from: '7067', scene: 'C7NotAll', parts: ['DataChart'], source: 'Lally et al., 2010（ユニバーシティ・カレッジ・ロンドン）', transition: 'fade'},
    {id: 'C7-20', from: '7072', scene: 'C7Tonight', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'C7-21', from: '7076', scene: 'C7Stairs', parts: ['ProtocolList'], transition: 'fade'},
    {id: 'C7-22', from: '7079', scene: 'C7CanChange', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C7-23', from: '7083', scene: 'C7Finale', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C7-END', from: '7901', scene: 'EndFixed', parts: [], transition: 'fade'},
  ],
};
