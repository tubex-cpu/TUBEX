import type {ChapterSpec} from './types';

// 第5章 土台③「運動」（C5-00〜C5-26。台本の行 5001〜5068）
// 右下の出典は、台本が名前を出している研究で、論文を特定できたものだけに出す。
// 出さないもの：2026年の最新分析（5026）・14時間燃え続ける（5027）・2026年の最新レビュー（5033）・
// ハーバード大学の研究（5047）・会う直前の筋トレ（5062）は、台本の記述に合う論文を確実に特定できないため空にする。
export const chapter05: ChapterSpec = {
  key: '5',
  label: 'CH.05　土台③「運動」',
  scenes: [
    {id: 'C5-00', from: '0001', scene: 'C5Title', parts: ['ChapterTitle']},
    {id: 'C5-01', from: '5001', scene: 'C5Third', parts: [], transition: 'fade'},
    {id: 'C5-02', from: '5003', scene: 'C5NoRun', parts: [], transition: 'slide'},
    {id: 'C5-03', from: '5006', scene: 'C5Grip', parts: [], source: 'Peterson et al., 2023（ミシガン大学）', transition: 'fade'},
    {id: 'C5-04', from: '5007', scene: 'C5Metab', parts: [], source: 'Pontzer et al., 2021（Science）', transition: 'slide'},
    {id: 'C5-05', from: '5009', scene: 'C5Trap', parts: [], transition: 'fade'},
    {id: 'C5-06', from: '5012', scene: 'C5Backfire', parts: [], transition: 'slide'},
    {id: 'C5-07', from: '5014', scene: 'C5Cortisol', parts: ['HormoneBadge'], transition: 'fade'},
    {id: 'C5-08', from: '5016', scene: 'C5Loser', parts: [], source: 'Fothergill et al., 2016（米国立衛生研究所）', transition: 'slide'},
    {id: 'C5-09', from: '5018', scene: 'C5Rule', parts: [], transition: 'fade'},
    {id: 'C5-10', from: '5020', scene: 'C5Tabata', parts: [], source: 'Tabata et al., 1996', transition: 'slide'},
    {id: 'C5-11', from: '5023', scene: 'C5Mito', parts: ['DataChart'], source: 'Robinson et al., 2017（メイヨー・クリニック）', transition: 'fade'},
    {id: 'C5-12', from: '5027', scene: 'C5Reasons', parts: [], transition: 'slide'},
    {id: 'C5-13', from: '5030', scene: 'C5Moves', parts: [], transition: 'fade'},
    {id: 'C5-14', from: '5033', scene: 'C5Combo', parts: [], transition: 'slide'},
    {id: 'C5-15', from: '5035', scene: 'C5NoMacho', parts: [], transition: 'fade'},
    {id: 'C5-16', from: '5038', scene: 'C5Ojisan', parts: [], transition: 'slide'},
    {id: 'C5-17', from: '5042', scene: 'C5Sort', parts: [], transition: 'fade'},
    {id: 'C5-18', from: '5044', scene: 'C5WallCheck', parts: [], transition: 'slide'},
    {id: 'C5-19', from: '5046', scene: 'C5BackLegs', parts: [], transition: 'fade'},
    {id: 'C5-20', from: '5048', scene: 'C5Menu', parts: [], transition: 'slide'},
    {id: 'C5-21', from: '5050', scene: 'C5Towel', parts: [], transition: 'fade'},
    {id: 'C5-22', from: '5054', scene: 'C5Wall', parts: [], transition: 'slide'},
    {id: 'C5-23', from: '5056', scene: 'C5Squat', parts: [], transition: 'fade'},
    {id: 'C5-24', from: '5060', scene: 'C5PreDate', parts: [], transition: 'slide'},
    {id: 'C5-25', from: '5063', scene: 'C5Sauna', parts: [], source: 'Laukkanen et al., 2015（東フィンランド大学）', transition: 'fade'},
    {id: 'C5-26', from: '5065', scene: 'C5Order', parts: ['ChapterTitle'], transition: 'slide'},
  ],
};
