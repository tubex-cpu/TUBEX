import type {ChapterSpec} from './types';

// 序章（絵コンテ episodes/rikutsu-029-body-science/05_storyboard_ch0-1.md の P01〜P08）
// 序章は研究名が出てこないので、右下の出典は出さない
export const chapter00: ChapterSpec = {
  key: '0',
  label: 'PROLOGUE　序章',
  scenes: [
    {id: 'P01', from: '0001', scene: 'P01Sign', parts: ['DataChart', 'BodyScanMap']},
    {id: 'P02', from: '0002', scene: 'P02TwoMen', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'P03', from: '0004', scene: 'P03Myth', parts: ['MythVsFact'], transition: 'slide'},
    {id: 'P04', from: '0007', scene: 'P04Patch', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'P05', from: '0009', scene: 'P05Dots', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'P06', from: '0012', scene: 'P06Relief', parts: ['MythVsFact'], transition: 'fade'},
    {id: 'P07', from: '0014', scene: 'P07OneCause', parts: ['BodyScanMap'], transition: 'fade'},
    {id: 'P08', from: '0018', scene: 'P08Map', parts: ['ProtocolList'], transition: 'slide'},
    {id: 'P09', from: '0021', scene: 'P09Save', parts: ['ChapterTitle'], transition: 'fade'},
    // 固定のオープニング（020・022 と同じ題字）
    {id: 'P10', from: 'title', scene: 'P10Title', parts: [], transition: 'fade'},
  ],
};
