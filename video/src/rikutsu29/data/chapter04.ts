import type {ChapterSpec} from './types';

// 第4章（台本 4001〜4077）C4-00〜C4-36
// 右下の出典は、台本が名前や条件（国・人数・実験の内容・数値）で特定できる研究で、論文を確かめられたものだけに出す。
// 「4分の1以上が筋肉」・2026年の腸内環境の研究・2025年の800人以上の分析・人工甘味料の「複数の研究」・休肝日／チェイサーの効果は、
// 台本が研究を名指ししていないか、論文を1本に確実に特定できていないので出典を出さない。
export const chapter04: ChapterSpec = {
  key: '4',
  label: 'CH.04　土台②「食事と腸内環境」',
  scenes: [
    {id: 'C4-00', from: '0001', scene: 'C4Title', parts: ['ChapterTitle']},
    {id: 'C4-01', from: '4001', scene: 'C4Intro', parts: [], transition: 'fade'},
    {id: 'C4-02', from: '4004', scene: 'C4Glyco', parts: [], transition: 'slide'},
    {id: 'C4-03', from: '4006', scene: 'C4Dutch', parts: [], source: 'Noordam et al., 2013（ライデン長寿研究）', transition: 'fade'},
    {id: 'C4-04', from: '4007', scene: 'C4Rust', parts: [], transition: 'slide'},
    {id: 'C4-05', from: '4011', scene: 'C4Gut', parts: [], transition: 'fade'},
    {id: 'C4-06', from: '4013', scene: 'C4Switch', parts: [], transition: 'fade'},
    {id: 'C4-07', from: '4014', scene: 'C4Onigiri', parts: [], transition: 'slide'},
    {id: 'C4-08', from: '4015', scene: 'C4Restrict', parts: [], transition: 'fade'},
    {id: 'C4-09', from: '4018', scene: 'C4Muscle', parts: [], transition: 'fade'},
    {id: 'C4-10', from: '4019', scene: 'C4Starve', parts: [], source: 'Keys et al., 1950（ミネソタ飢餓実験）', transition: 'slide'},
    {id: 'C4-11', from: '4020', scene: 'C4Gaunt', parts: [], transition: 'fade'},
    {id: 'C4-12', from: '4023', scene: 'C4Spike', parts: [], transition: 'slide'},
    {id: 'C4-13', from: '4025', scene: 'C4Folder', parts: [], transition: 'fade'},
    {id: 'C4-14', from: '4027', scene: 'C4Check', parts: [], transition: 'fade'},
    {id: 'C4-15', from: '4029', scene: 'C4Answer', parts: [], transition: 'slide'},
    {id: 'C4-16', from: '4030', scene: 'C4Order', parts: [], transition: 'fade'},
    {id: 'C4-17', from: '4033', scene: 'C4Cornell', parts: [], source: 'Shukla et al., 2015（ワイル・コーネル医科大学）', transition: 'slide'},
    {id: 'C4-18', from: '4034', scene: 'C4Teishoku', parts: [], transition: 'fade'},
    {id: 'C4-19', from: '4036', scene: 'C4Fast', parts: [], transition: 'slide'},
    {id: 'C4-20', from: '4038', scene: 'C4Autophagy', parts: [], transition: 'fade'},
    {id: 'C4-21', from: '4040', scene: 'C4FastStudy', parts: [], transition: 'fade'},
    {id: 'C4-22', from: '4041', scene: 'C4Twelve', parts: [], transition: 'slide'},
    {id: 'C4-23', from: '4043', scene: 'C4NgIntro', parts: [], transition: 'fade'},
    {id: 'C4-24', from: '4044', scene: 'C4Juice', parts: [], transition: 'slide'},
    {id: 'C4-25', from: '4049', scene: 'C4Coffee', parts: [], transition: 'slide'},
    {id: 'C4-26', from: '4053', scene: 'C4Zero', parts: [], transition: 'slide'},
    {id: 'C4-27', from: '4056', scene: 'C4Four', parts: [], transition: 'fade'},
    {id: 'C4-28', from: '4057', scene: 'C4Konbini', parts: [], transition: 'fade'},
    {id: 'C4-29', from: '4061', scene: 'C4Tray', parts: [], transition: 'slide'},
    {id: 'C4-30', from: '4064', scene: 'C4Foods', parts: [], transition: 'fade'},
    {id: 'C4-31', from: '4067', scene: 'C4Menu', parts: [], transition: 'slide'},
    {id: 'C4-32', from: '4069', scene: 'C4Course', parts: [], transition: 'fade'},
    {id: 'C4-33', from: '4072', scene: 'C4Smart', parts: [], transition: 'fade'},
    {id: 'C4-34', from: '4073', scene: 'C4Kyukan', parts: [], transition: 'slide'},
    {id: 'C4-35', from: '4075', scene: 'C4Distill', parts: [], transition: 'slide'},
    {id: 'C4-36', from: '4076', scene: 'C4Chaser', parts: ['ChapterTitle'], transition: 'slide'},
  ],
};
