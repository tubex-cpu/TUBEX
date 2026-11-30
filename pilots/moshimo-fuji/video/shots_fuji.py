"""「もしも富士山が噴火したら」のカット表（render_shot.py が NEKO_SHOTS=shots_fuji のときに読む）。
部品は fj.py（南海トラフの nk.py・ns1〜ns4.py の上に足す）、カットは fs1.py（章0〜10）・fs2.py（章11〜20）・fs3.py（章21〜30）。
台本：../03_script.md（SCENE 01〜30 ＝ 章0〜29、章30 ＝ エンドカード）。返り値 meta は NB()"""
from fs3 import *

# 章 -> [(その章の何行目から（-1＝章の頭）, カット関数)]
SHOTS = {
    0: [(-1, fOffice), (2, fMeeting), (3, fWindowFuji), (4, fFujiCloud), (6, fPhonesRing), (7, fErupt), (8, fColumn), (9, fWindowCrowd)],
    1: [(-1, fGotemba), (2, fNightNoon), (3, fPumice), (5, fRoofHit), (6, fRunInside), (7, fRoadGone)],
    2: [(-1, fMapPlume), (2, fMapYokohama), (3, fTokyoBlue), (4, fOfficeBand)],
    3: [(-1, fShinjukuDark), (3, fLampsOn), (4, fHeadlights), (5, fAshSnow), (7, fPalm), (8, fRubEyes), (9, fHanky)],
    4: [(-1, fYamanote), (1, fRailThin), (4, fRailGate), (5, fLinesMap), (6, fTrainInside)],
    5: [(-1, fHaneda), (2, fRunwayAsh), (3, fPlaneAsh), (4, fPlanesAway), (5, fKekko)],
    6: [(-1, fStation3pm), (1, fWorldBusiest), (2, fToSubway), (3, fLineStill), (4, fFewTrains), (6, fSpeaker), (7, fSitDown), (8, fAshShoulder), (9, fMemory311), (10, fNoOneKnows)],
    7: [(-1, fCalls), (1, fPhoneNG), (2, fMother), (3, fSending)],
    8: [(-1, fShutoko), (2, fSkid), (4, fJam), (6, fAmbulance)],
    9: [(-1, fKonbini), (2, fShelvesGo), (4, fKonbiniOut), (6, fClerk)],
    10: [(-1, fKoshu), (2, fKoshuLine), (3, fUmbrellas), (4, fFeet), (5, fGust), (6, fRestHedge)],
    11: [(-1, fEdoNight), (1, fEdoFuji), (2, fEdoQuake), (3, fEdoThunder), (4, fHakuseki), (6, fEdoLightning), (7, fEdoDark), (8, fEdoCandle),
         (9, fEdoBlackAsh), (11, fEdoCough), (12, fEdoPoem), (14, fHongo)],
    12: [(-1, fDay2), (2, fBikes), (3, fSweepers), (4, fReAsh), (5, fDay2Wide), (7, fSweepAgain)],
    13: [(-1, fRainStarts), (2, fMudStreet), (3, fBikeFall), (5, fHoodMud), (6, fMudDry), (7, fMudHeavy)],
    14: [(-1, fSetagaya), (1, fInsulator), (3, fSpark), (5, fBlocksOut), (6, fSignalOff), (7, fKengai), (8, fLandline), (9, fDarkRain)],
    15: [(-1, fSubway), (2, fTrackWalk), (3, fExitStairs), (4, fBayTower), (5, fElevTrap), (6, fElder40), (7, fFamilyStairs)],
    16: [(-1, fTapDry), (2, fPumpStop), (4, fDrainClog), (5, fSewerShare), (6, fPipeMud), (7, fToilet), (8, fWaterTruck)],
    17: [(-1, fMudCars), (2, fSpin), (3, fTruckSlow), (5, fShelfStill), (6, f4WD)],
    18: [(-1, fPlant), (2, fFilter), (3, fWorkers), (5, fTanker), (7, fDimCity)],
    19: [(-1, fClosedTown), (1, fDeadStation), (2, fWalkOut), (3, fTape), (4, fDustTV), (5, fGoggles), (6, fCough), (7, fBalcony), (8, fBagsDoor), (9, fHousesStand)],
    20: [(-1, fFoothill), (1, fKneeAsh), (2, fRoofSag), (3, fNoPeople), (4, fNoMachine), (5, fBuriedPaddy)],
    21: [(-1, fDay15Fuji), (1, fPlumeThin), (3, fDay15Avenue), (5, fNoTracks), (6, fGreyDesert)],
    22: [(-1, fCleanStart), (1, fLoaders), (2, fBagFill), (3, fTarps), (4, fParksFill)],
    23: [(-1, fSunnyAsh), (1, fWindAsh), (2, fCarAsh), (3, fHose), (4, fLaundry), (5, fClosedWindow)],
    24: [(-1, fValley), (1, fValleyRain), (2, fSeal), (3, fDebris), (4, fSakawa), (5, fSakawaMap)],
    25: [(-1, fHoeiVillage), (1, fSand3m), (2, fSandHigh), (3, fKura), (4, fCanal), (5, fHunger), (6, fOdawara), (7, fLordPlea), (8, fCoins),
         (9, fCoinsTax), (11, fCoinsAway), (12, fDig), (13, fSandPile)],
    26: [(-1, fSummer), (1, fHeavyRain), (2, fSandSlide), (3, fShallow), (4, fLeveeBreak), (5, fFloodPlain), (6, fVillageWater), (7, fRoofWatch), (8, fFloodYears)],
    27: [(-1, fBarren), (1, fYoshimune), (2, fKyugu), (3, fPaddyYears), (4, fMikuriya), (5, fFamine), (6, fIkki), (7, fGenerations)],
    28: [(-1, fMonth), (1, fOneLane), (2, fBagsWalk), (3, fPlatform), (4, fParkTarp), (5, fWindy), (6, fOffice30b), (7, fFujiQuiet), (8, fSill)],
    29: [(-1, fHoeiCrater), (1, fSlope), (2, fRoadDebris), (3, fPebbles), (4, fLessonTokyo), (5, fLessonHome), (6, fLessonMask), (7, fLessonRiver), (8, fLessonFuji)],
    30: [(-1, fEnd)],
}
