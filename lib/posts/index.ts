// Each article lives in its own file under ./articles/<slug>.ts.
// To publish a new article: create ./articles/<slug>.ts, import it below, and append it to the END of `posts`.
// Array order matters: the first entry is the oldest article and the last entry is the newest.
// Every article must set phase, interests, topics and inAppFeed (see types.ts). These feed the in-app Today page article section.
import type { Post } from "./types"
import understandingYourFourCyclePhases from "./articles/understanding-your-four-cycle-phases"
import eatingForYourCycle from "./articles/eating-for-your-cycle"
import howToTrainWithYourCycle from "./articles/how-to-train-with-your-cycle"
import whichHealthTrackerIsBestForWomen from "./articles/which-health-tracker-is-best-for-women"
import topHealthAppsForWomen from "./articles/top-health-apps-for-women"
import whichHealthAppIsMostAccurateForWomen from "./articles/which-health-app-is-most-accurate-for-women"
import whichExerciseIsBestForFemales from "./articles/which-exercise-is-best-for-females"
import isFemaleFocusedFitnessWorthIt from "./articles/is-female-focused-fitness-worth-it"
import whatIsThe333RuleForWorkingOut from "./articles/what-is-the-3-3-3-rule-for-working-out"
import whatIsTheBestWayToTrackYourHormonesAtHome from "./articles/what-is-the-best-way-to-track-your-hormones-at-home"
import canYourPeriodAffectYourSleepQuality from "./articles/can-your-period-affect-your-sleep-quality"
import whatFoodsHelpBalanceHormonesNaturally from "./articles/what-foods-help-balance-hormones-naturally"
import top10HealthAndFitnessAppsForWomen from "./articles/top-10-health-and-fitness-apps-for-women"
import is30MinutesOfExerciseEnoughForFemales from "./articles/is-30-minutes-of-exercise-enough-for-females"
import whatIsPerimenopauseAndWhenDoesItStart from "./articles/what-is-perimenopause-and-when-does-it-start"
import bestFreeFitnessAppsForWomen from "./articles/best-free-fitness-apps-for-women"
import whatIsAnObgynApp from "./articles/what-is-an-obgyn-app"
import isHrtSafeTheLatestScience from "./articles/is-hrt-safe-the-latest-science"
import howToTrackFemaleFertility from "./articles/how-to-track-female-fertility"
import isThereAnAppForHormonalImbalance from "./articles/is-there-an-app-for-hormonal-imbalance"
import shouldWomenTakeCreatine from "./articles/should-women-take-creatine"
import whyDoIFeelMoreAnxiousBeforeMyPeriod from "./articles/why-do-i-feel-more-anxious-before-my-period"
import canAWearableTrackYourHormones from "./articles/can-a-wearable-track-your-hormones"
import howToCheckOvulationOnYourPhone from "./articles/how-to-check-ovulation-on-your-phone"
import whenAmIMostFertile from "./articles/when-am-i-most-fertile"
import doesCycleSyncingActuallyWork from "./articles/does-cycle-syncing-actually-work"
import isAPeriodTrackingApp100PercentAccurate from "./articles/is-a-period-tracking-app-100-percent-accurate"
import whatToEatToGetPregnantFaster from "./articles/what-to-eat-to-get-pregnant-faster"
import canStrengthTrainingProtectWomensHeartHealth from "./articles/can-strength-training-protect-womens-heart-health"
import howToIncreaseOvulationNaturally from "./articles/how-to-increase-ovulation-naturally"
import howDoFertilityAppsWork from "./articles/how-do-fertility-apps-work"
import doesStressReallyDelayYourPeriod from "./articles/does-stress-really-delay-your-period"
import _7SignsOfOvulation from "./articles/7-signs-of-ovulation"
import periodTrackingAppMadeByAWoman from "./articles/period-tracking-app-made-by-a-woman"
import whatAreTheSignsOfHighCortisolInWomen from "./articles/what-are-the-signs-of-high-cortisol-in-women"
import amIFertileBeforeMyPeriod from "./articles/am-i-fertile-before-my-period"
import howAccurateArePeriodTrackingApps from "./articles/how-accurate-are-period-tracking-apps"
import whyDoesMyLibidoChangeThroughoutMyCycle from "./articles/why-does-my-libido-change-throughout-my-cycle"
import bestAppForMenstrualHealth from "./articles/best-app-for-menstrual-health"
import bestPeriodTrackerApp from "./articles/best-period-tracker-app"
import whyDoICraveSugarBeforeMyPeriod from "./articles/why-do-i-crave-sugar-before-my-period"
import bestFloAlternatives from "./articles/best-flo-alternatives"
import whatDoesAPeriodTrackingAppDo from "./articles/what-does-a-period-tracking-app-do"
import doesYourMenstrualCycleAffectMuscleGrowth from "./articles/does-your-menstrual-cycle-affect-muscle-growth"
import whatCausesHormonalImbalanceInWomen from "./articles/what-causes-hormonal-imbalance-in-women"
import howDoYouKnowIfYourHormonesAreOff from "./articles/how-do-you-know-if-your-hormones-are-off"
import whatIsTheLutealPhase from "./articles/what-is-the-luteal-phase"
import doesSugarAffectYourHormones from "./articles/does-sugar-affect-your-hormones"
import whatIsCortisolAndWhyDoesItMatterForWomen from "./articles/what-is-cortisol-and-why-does-it-matter-for-women"
import whyDoIGetBrainFogBeforeMyPeriod from "./articles/why-do-i-get-brain-fog-before-my-period"
import howDoYouReduceCortisolNaturally from "./articles/how-do-you-reduce-cortisol-naturally"
import whatIsOestrogenDominance from "./articles/what-is-oestrogen-dominance"
import whyAmISoTiredBeforeMyPeriod from "./articles/why-am-i-so-tired-before-my-period"
import howDoYouBoostProgesteroneNaturally from "./articles/how-do-you-boost-progesterone-naturally"
import signsOfLowOestrogen from "./articles/signs-of-low-oestrogen"
import doesSeedCyclingActuallyWorkForHormoneBalance from "./articles/does-seed-cycling-actually-work-for-hormone-balance"
import whatVitaminsShouldWomenTakeDaily from "./articles/what-vitamins-should-women-take-daily"
import howDoesStressAffectYourMenstrualCycle from "./articles/how-does-stress-affect-your-menstrual-cycle"
import shouldWomenTakeTestosterone from "./articles/should-women-take-testosterone"
import whatIsCycleSyncingAndDoesItActuallyWork from "./articles/what-is-cycle-syncing-and-does-it-actually-work"
import howMuchSleepDoWomenNeedComparedToMen from "./articles/how-much-sleep-do-women-need-compared-to-men"
import whyDoMyBreastsHurtBeforeMyPeriod from "./articles/why-do-my-breasts-hurt-before-my-period"
import bestTimeOfDayToWorkOutForWomen from "./articles/best-time-of-day-to-work-out-for-women"
import canExerciseReducePeriodPain from "./articles/can-exercise-reduce-period-pain"
import whatIsPmosAndWhyWasPcosRenamed from "./articles/what-is-pmos-and-why-was-pcos-renamed"
import canYouDoTheDubaiFitnessChallengeOnYourPeriod from "./articles/can-you-do-the-dubai-fitness-challenge-on-your-period"
import howToFit30MinutesOfExerciseIntoABusyDay from "./articles/how-to-fit-30-minutes-of-exercise-into-a-busy-day"
import canAnAmhTestTellYouWhenMenopauseWillStart from "./articles/can-an-amh-test-tell-you-when-menopause-will-start"
import howShouldWomenTrainForA5kOr10k from "./articles/how-should-women-train-for-a-5k-or-10k"
import isItSafeToExerciseInTheHeatInDubai from "./articles/is-it-safe-to-exercise-in-the-heat-in-dubai"
import isEndometriosisLinkedToMigraines from "./articles/is-endometriosis-linked-to-migraines"
import whatToEatBeforeAMorningWorkout from "./articles/what-to-eat-before-a-morning-workout"
import howMuchWaterShouldWomenDrinkWhenExercising from "./articles/how-much-water-should-women-drink-when-exercising"
import whatHappensToYourBodyWhenYouReachMenopause from "./articles/what-happens-to-your-body-when-you-reach-menopause"
import whyDoIHaveMoreEnergyTheWeekAfterMyPeriod from "./articles/why-do-i-have-more-energy-the-week-after-my-period"
import doYouNeedMoreIronDuringYourPeriod from "./articles/do-you-need-more-iron-during-your-period"
import whyDoIGetPainWhenIOvulate from "./articles/why-do-i-get-pain-when-i-ovulate"
import whyDoIBreakOutBeforeMyPeriod from "./articles/why-do-i-break-out-before-my-period"
import doesPilatesCountAsStrengthTraining from "./articles/does-pilates-count-as-strength-training"
import whyDoIGetDiarrhoeaOnMyPeriod from "./articles/why-do-i-get-diarrhoea-on-my-period"
import isItOkayToExerciseEveryDayAsAWoman from "./articles/is-it-okay-to-exercise-every-day-as-a-woman"
import canExercisingTooMuchStopYourPeriod from "./articles/can-exercising-too-much-stop-your-period"
import whyCantISleepDuringPerimenopause from "./articles/why-cant-i-sleep-during-perimenopause"
import howLongShouldYourFollicularPhaseBe from "./articles/how-long-should-your-follicular-phase-be"
import whatHelpsPeriodCrampsTheFastest from "./articles/what-helps-period-cramps-the-fastest"
import isSpottingDuringOvulationNormal from "./articles/is-spotting-during-ovulation-normal"
import whyDoIGetHeadachesBeforeMyPeriod from "./articles/why-do-i-get-headaches-before-my-period"
import doesPilatesStrengthenYourPelvicFloor from "./articles/does-pilates-strengthen-your-pelvic-floor"
import whyDoIGetBloatedBeforeMyPeriod from "./articles/why-do-i-get-bloated-before-my-period"
import howToReduceMuscleSorenessQuickly from "./articles/how-to-reduce-muscle-soreness-quickly"
import mentalHealthBenefitsOfExerciseForWomen from "./articles/mental-health-benefits-of-exercise-for-women"
import canYourPeriodRevealHeartDiseaseRisk from "./articles/can-your-period-reveal-heart-disease-risk"
import canYouGetPregnantRightAfterYourPeriod from "./articles/can-you-get-pregnant-right-after-your-period"
import isItNormalToHaveBloodClotsOnYourPeriod from "./articles/is-it-normal-to-have-blood-clots-on-your-period"
import areYouMoreLikelyToGetInjuredAroundOvulation from "./articles/are-you-more-likely-to-get-injured-around-ovulation"
import whyDoIFeelHotterBeforeMyPeriod from "./articles/why-do-i-feel-hotter-before-my-period"
import doesYogaHelpYouSleepBetter from "./articles/does-yoga-help-you-sleep-better"
import isMelasmaCausedByHormones from "./articles/is-melasma-caused-by-hormones"
import howLongDoesItTakeToRecoverAfterA10k from "./articles/how-long-does-it-take-to-recover-after-a-10k"
import doesYogaHelpBalanceHormones from "./articles/does-yoga-help-balance-hormones"
import doesHrtIncreaseHeartDiseaseRisk from "./articles/does-hrt-increase-heart-disease-risk"
import isTheWeekAfterYourPeriodBestForABreastCheck from "./articles/is-the-week-after-your-period-best-for-a-breast-check"
import whyDoIFeelSickOnMyPeriod from "./articles/why-do-i-feel-sick-on-my-period"
import canYouHaveAPeriodWithoutOvulating from "./articles/can-you-have-a-period-without-ovulating"
import whyIsMyAsthmaWorseBeforeMyPeriod from "./articles/why-is-my-asthma-worse-before-my-period"
import doesBreathworkActuallyReduceStress from "./articles/does-breathwork-actually-reduce-stress"
import canYouSwimOnYourPeriod from "./articles/can-you-swim-on-your-period"
import howToKeepExercisingAfterAFitnessChallenge from "./articles/how-to-keep-exercising-after-a-fitness-challenge"
import bestExerciseForPerimenopause from "./articles/best-exercise-for-perimenopause"
import howMuchProteinDoWomenActuallyNeed from "./articles/how-much-protein-do-women-actually-need"
import isBloodSugarLowerInTheFollicularPhase from "./articles/is-blood-sugar-lower-in-the-follicular-phase"
import doesCoffeeMakePeriodCrampsWorse from "./articles/does-coffee-make-period-cramps-worse"
import doYouEatLessAroundOvulation from "./articles/do-you-eat-less-around-ovulation"
import doesExerciseFeelHarderInTheLutealPhase from "./articles/does-exercise-feel-harder-in-the-luteal-phase"
import canBreathingExercisesHelpHotFlushes from "./articles/can-breathing-exercises-help-hot-flushes"
import isSwimmingGoodForYourBones from "./articles/is-swimming-good-for-your-bones"
import earlySignsOfEndometriosis from "./articles/early-signs-of-endometriosis"
import isAShortLutealPhaseAProblem from "./articles/is-a-short-luteal-phase-a-problem"
import canLowVitaminDMakeYourPeriodsIrregular from "./articles/can-low-vitamin-d-make-your-periods-irregular"
import doYouSleepBetterInTheFollicularPhase from "./articles/do-you-sleep-better-in-the-follicular-phase"
import whyDoesMyLowerBackHurtOnMyPeriod from "./articles/why-does-my-lower-back-hurt-on-my-period"
import isItNormalToFeelMoreConfidentAroundOvulation from "./articles/is-it-normal-to-feel-more-confident-around-ovulation"
import whyIsMyRestingHeartRateHigherBeforeMyPeriod from "./articles/why-is-my-resting-heart-rate-higher-before-my-period"
import canMeditationHelpWithPms from "./articles/can-meditation-help-with-pms"
import isCyclingBadForWomensPelvicHealth from "./articles/is-cycling-bad-for-womens-pelvic-health"
import doYouRecoverFasterInTheFollicularPhase from "./articles/do-you-recover-faster-in-the-follicular-phase"
import howMuchBloodDoYouLoseOnYourPeriod from "./articles/how-much-blood-do-you-lose-on-your-period"
import howLongDoesOvulationLast from "./articles/how-long-does-ovulation-last"
import doYouBurnMoreCaloriesBeforeYourPeriod from "./articles/do-you-burn-more-calories-before-your-period"
import canMeditationHelpYouSleepBetter from "./articles/can-meditation-help-you-sleep-better"
import isCyclingGoodForYourKnees from "./articles/is-cycling-good-for-your-knees"
import doesVitaminDIncreaseOrDecreaseOestrogen from "./articles/does-vitamin-d-increase-or-decrease-oestrogen"
import howToTellIfYouNeedHrt from "./articles/how-to-tell-if-you-need-hrt"
import doVaginalLasersWorkForMenopauseSymptoms from "./articles/do-vaginal-lasers-work-for-menopause-symptoms"
import whatHappensDuringAPapSmear from "./articles/what-happens-during-a-pap-smear"
import howToRaiseOestrogenLevels from "./articles/how-to-raise-oestrogen-levels"
import canYourGutHealthAffectYourPeriod from "./articles/can-your-gut-health-affect-your-period"
import isYourSkinBetterInTheFollicularPhase from "./articles/is-your-skin-better-in-the-follicular-phase"
import whyDoIFeelDizzyOnMyPeriod from "./articles/why-do-i-feel-dizzy-on-my-period"
import areYouStrongerDuringOvulation from "./articles/are-you-stronger-during-ovulation"
import whyAmISoAngryBeforeMyPeriod from "./articles/why-am-i-so-angry-before-my-period"
import doIceBathsWorkForWomen from "./articles/do-ice-baths-work-for-women"
import isHikingGoodForYourMentalHealth from "./articles/is-hiking-good-for-your-mental-health"
import sideEffectsOfOestrogenAndProgesteroneHrt from "./articles/side-effects-of-oestrogen-and-progesterone-hrt"
import howMuchDoesItCostToSeeAGynaecologistInDubai from "./articles/how-much-does-it-cost-to-see-a-gynaecologist-in-dubai"
import canWeightLossInjectionsAffectYourPeriod from "./articles/can-weight-loss-injections-affect-your-period"
import canYouFocusBetterInTheFollicularPhase from "./articles/can-you-focus-better-in-the-follicular-phase"
import whyAmISoTiredOnMyPeriod from "./articles/why-am-i-so-tired-on-my-period"
import canYouOvulateTwiceInOneMonth from "./articles/can-you-ovulate-twice-in-one-month"
import whyAmIConstipatedBeforeMyPeriod from "./articles/why-am-i-constipated-before-my-period"
import doesHikingCountAsCardioOrStrengthTraining from "./articles/does-hiking-count-as-cardio-or-strength-training"
import doesJournalingHelpWithAnxiety from "./articles/does-journaling-help-with-anxiety"

export type { Post } from "./types"
export { EDITORIAL_REVIEW_PROCESS } from "./types"

export const posts: Post[] = [
  understandingYourFourCyclePhases,
  eatingForYourCycle,
  howToTrainWithYourCycle,
  // --- NEW ARTICLES: "What is the best health app for women?" cluster ---
  whichHealthTrackerIsBestForWomen,
  topHealthAppsForWomen,
  whichHealthAppIsMostAccurateForWomen,
  whichExerciseIsBestForFemales,
  isFemaleFocusedFitnessWorthIt,
  whatIsThe333RuleForWorkingOut,
  whatIsTheBestWayToTrackYourHormonesAtHome,
  canYourPeriodAffectYourSleepQuality,
  whatFoodsHelpBalanceHormonesNaturally,
  top10HealthAndFitnessAppsForWomen,
  is30MinutesOfExerciseEnoughForFemales,
  whatIsPerimenopauseAndWhenDoesItStart,
  bestFreeFitnessAppsForWomen,
  whatIsAnObgynApp,
  isHrtSafeTheLatestScience,
  howToTrackFemaleFertility,
  isThereAnAppForHormonalImbalance,
  shouldWomenTakeCreatine,
  whyDoIFeelMoreAnxiousBeforeMyPeriod,
  canAWearableTrackYourHormones,
  howToCheckOvulationOnYourPhone,
  whenAmIMostFertile,
  doesCycleSyncingActuallyWork,
  isAPeriodTrackingApp100PercentAccurate,
  whatToEatToGetPregnantFaster,
  canStrengthTrainingProtectWomensHeartHealth,
  howToIncreaseOvulationNaturally,
  howDoFertilityAppsWork,
  doesStressReallyDelayYourPeriod,
  _7SignsOfOvulation,
  periodTrackingAppMadeByAWoman,
  whatAreTheSignsOfHighCortisolInWomen,
  amIFertileBeforeMyPeriod,
  howAccurateArePeriodTrackingApps,
  whyDoesMyLibidoChangeThroughoutMyCycle,
  bestAppForMenstrualHealth,
  bestPeriodTrackerApp,
  whyDoICraveSugarBeforeMyPeriod,
  bestFloAlternatives,
  whatDoesAPeriodTrackingAppDo,
  doesYourMenstrualCycleAffectMuscleGrowth,
  whatCausesHormonalImbalanceInWomen,
  howDoYouKnowIfYourHormonesAreOff,
  whatIsTheLutealPhase,
  doesSugarAffectYourHormones,
  whatIsCortisolAndWhyDoesItMatterForWomen,
  whyDoIGetBrainFogBeforeMyPeriod,
  howDoYouReduceCortisolNaturally,
  whatIsOestrogenDominance,
  whyAmISoTiredBeforeMyPeriod,
  howDoYouBoostProgesteroneNaturally,
  signsOfLowOestrogen,
  doesSeedCyclingActuallyWorkForHormoneBalance,
  whatVitaminsShouldWomenTakeDaily,
  howDoesStressAffectYourMenstrualCycle,
  shouldWomenTakeTestosterone,
  whatIsCycleSyncingAndDoesItActuallyWork,
  howMuchSleepDoWomenNeedComparedToMen,
  whyDoMyBreastsHurtBeforeMyPeriod,
  bestTimeOfDayToWorkOutForWomen,
  canExerciseReducePeriodPain,
  whatIsPmosAndWhyWasPcosRenamed,
  canYouDoTheDubaiFitnessChallengeOnYourPeriod,
  howToFit30MinutesOfExerciseIntoABusyDay,
  canAnAmhTestTellYouWhenMenopauseWillStart,
  howShouldWomenTrainForA5kOr10k,
  isItSafeToExerciseInTheHeatInDubai,
  isEndometriosisLinkedToMigraines,
  whatToEatBeforeAMorningWorkout,
  howMuchWaterShouldWomenDrinkWhenExercising,
  whatHappensToYourBodyWhenYouReachMenopause,
  whyDoIHaveMoreEnergyTheWeekAfterMyPeriod,
  doYouNeedMoreIronDuringYourPeriod,
  whyDoIGetPainWhenIOvulate,
  whyDoIBreakOutBeforeMyPeriod,
  doesPilatesCountAsStrengthTraining,
  whyDoIGetDiarrhoeaOnMyPeriod,
  isItOkayToExerciseEveryDayAsAWoman,
  canExercisingTooMuchStopYourPeriod,
  whyCantISleepDuringPerimenopause,
  howLongShouldYourFollicularPhaseBe,
  whatHelpsPeriodCrampsTheFastest,
  isSpottingDuringOvulationNormal,
  whyDoIGetHeadachesBeforeMyPeriod,
  doesPilatesStrengthenYourPelvicFloor,
  whyDoIGetBloatedBeforeMyPeriod,
  howToReduceMuscleSorenessQuickly,
  mentalHealthBenefitsOfExerciseForWomen,
  canYourPeriodRevealHeartDiseaseRisk,
  canYouGetPregnantRightAfterYourPeriod,
  isItNormalToHaveBloodClotsOnYourPeriod,
  areYouMoreLikelyToGetInjuredAroundOvulation,
  whyDoIFeelHotterBeforeMyPeriod,
  doesYogaHelpYouSleepBetter,
  isMelasmaCausedByHormones,
  howLongDoesItTakeToRecoverAfterA10k,
  doesYogaHelpBalanceHormones,
  doesHrtIncreaseHeartDiseaseRisk,
  isTheWeekAfterYourPeriodBestForABreastCheck,
  whyDoIFeelSickOnMyPeriod,
  canYouHaveAPeriodWithoutOvulating,
  whyIsMyAsthmaWorseBeforeMyPeriod,
  doesBreathworkActuallyReduceStress,
  canYouSwimOnYourPeriod,
  howToKeepExercisingAfterAFitnessChallenge,
  bestExerciseForPerimenopause,
  howMuchProteinDoWomenActuallyNeed,
  isBloodSugarLowerInTheFollicularPhase,
  doesCoffeeMakePeriodCrampsWorse,
  doYouEatLessAroundOvulation,
  doesExerciseFeelHarderInTheLutealPhase,
  canBreathingExercisesHelpHotFlushes,
  isSwimmingGoodForYourBones,
  earlySignsOfEndometriosis,
  isAShortLutealPhaseAProblem,
  canLowVitaminDMakeYourPeriodsIrregular,
  doYouSleepBetterInTheFollicularPhase,
  whyDoesMyLowerBackHurtOnMyPeriod,
  isItNormalToFeelMoreConfidentAroundOvulation,
  whyIsMyRestingHeartRateHigherBeforeMyPeriod,
  canMeditationHelpWithPms,
  isCyclingBadForWomensPelvicHealth,
  doYouRecoverFasterInTheFollicularPhase,
  howMuchBloodDoYouLoseOnYourPeriod,
  howLongDoesOvulationLast,
  doYouBurnMoreCaloriesBeforeYourPeriod,
  canMeditationHelpYouSleepBetter,
  isCyclingGoodForYourKnees,
  doesVitaminDIncreaseOrDecreaseOestrogen,
  howToTellIfYouNeedHrt,
  doVaginalLasersWorkForMenopauseSymptoms,
  whatHappensDuringAPapSmear,
  howToRaiseOestrogenLevels,
  canYourGutHealthAffectYourPeriod,
  isYourSkinBetterInTheFollicularPhase,
  whyDoIFeelDizzyOnMyPeriod,
  areYouStrongerDuringOvulation,
  whyAmISoAngryBeforeMyPeriod,
  doIceBathsWorkForWomen,
  isHikingGoodForYourMentalHealth,
  sideEffectsOfOestrogenAndProgesteroneHrt,
  howMuchDoesItCostToSeeAGynaecologistInDubai,
  canWeightLossInjectionsAffectYourPeriod,
  canYouFocusBetterInTheFollicularPhase,
  whyAmISoTiredOnMyPeriod,
  canYouOvulateTwiceInOneMonth,
  whyAmIConstipatedBeforeMyPeriod,
  doesHikingCountAsCardioOrStrengthTraining,
  doesJournalingHelpWithAnxiety,
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getLatestPosts(count = 3): Post[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, count)
}

export function getTrendingPost(): Post | undefined {
  return posts.find((p) => p.trending === true)
}
