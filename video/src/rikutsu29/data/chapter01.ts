import type {ChapterSpec} from './types';

// 第1章（絵コンテ episodes/rikutsu-029-body-science/05_storyboard_ch0-1.md の C1-00〜C1-20）
// 右下の出典は、台本が名前を出している研究で、論文を特定できたものだけに出す。
// 江戸時代の「約半数」・徳川家慶の子ども・加熱式タバコ2本・約700人の肌質調査は、論文を特定できていないので出典を出さない。
const KAROLINSKA = 'Axelsson et al., 2018（カロリンスカ研究所）';
export const chapter01: ChapterSpec = {
  key: '1',
  label: 'CH.01　すべての元凶「体内炎症」',
  scenes: [
    {id: 'C1-00', from: '0001', scene: 'C1Title', parts: ['ChapterTitle']},
    {id: 'C1-01', from: '1001', scene: 'C1First', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C1-02', from: '1005', scene: 'C1Karolinska', parts: ['StudyCard', 'DataChart'], source: KAROLINSKA, transition: 'slide'},
    {id: 'C1-03', from: '1012', scene: 'C1Faces', parts: ['BodyScanMap'], source: KAROLINSKA, transition: 'fade'},
    {id: 'C1-04', from: '1015', scene: 'C1Distance', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C1-05', from: '1018', scene: 'C1History', parts: ['DataChart'], transition: 'slide'},
    {id: 'C1-06', from: '1023', scene: 'C1Ieyoshi', parts: ['DataChart'], transition: 'fade'},
    {id: 'C1-07', from: '1024', scene: 'C1Shield', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'C1-08', from: '1029', scene: 'C1London', parts: ['StudyCard', 'DataChart'], source: 'Curtis et al., 2004（ロンドン大学 衛生熱帯医学大学院）', transition: 'slide'},
    {id: 'C1-09', from: '1032', scene: 'C1Lamp', parts: ['MythVsFact'], source: 'Park et al., 2007／Duncan & Schaller, 2009（ブリティッシュコロンビア大学）', transition: 'fade'},
    {id: 'C1-10', from: '1035', scene: 'C1Leak', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C1-11', from: '1040', scene: 'C1FiveParts', parts: ['BodyScanMap', 'ProtocolList'], transition: 'slide'},
    {id: 'C1-12', from: '1049', scene: 'C1Check', parts: ['SelfCheckCard'], transition: 'fade'},
    {id: 'C1-13', from: '1053', scene: 'C1Boya', parts: ['BodyScanMap', 'DataChart'], transition: 'slide'},
    {id: 'C1-14', from: '1057', scene: 'C1Fat', parts: ['DataChart', 'BodyScanMap'], source: '日本肥満学会（BMI25）／厚生労働省 国民健康・栄養調査', transition: 'fade'},
    {id: 'C1-15', from: '1062', scene: 'C1Cell', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C1-16', from: '1064', scene: 'C1Nhanes', parts: ['StudyCard', 'DataChart'], source: 'Visser et al., 1999（米国 NHANES III）', transition: 'fade'},
    {id: 'C1-17', from: '1066', scene: 'C1Smoke', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'C1-18', from: '1071', scene: 'C1Vessel', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'C1-19', from: '1076', scene: 'C1Paint', parts: ['MythVsFact', 'DataChart'], transition: 'slide'},
    {id: 'C1-20', from: '1083', scene: 'C1Exits', parts: ['ProtocolList'], transition: 'fade'},
  ],
};
