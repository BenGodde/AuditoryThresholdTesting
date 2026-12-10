/******************************** 
 * Auditory_Threshold_Test *
 ********************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2025.2.0.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'Auditory_Threshold_Test';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// Run 'Before Experiment' code from code
// ============================================
// LOCAL CSV DATA STORAGE
// ============================================

let experimentData = [];

function downloadExperimentCSV() {

    if (experimentData.length === 0) {
        console.warn("No experiment data available.");
        return;
    }

    const columns = [
        "participant",
        "session",
        "trial",
        "frequency",
        "frequencyIndex",
        "level",
        "nextLevel",
        "frequencyDifferenceHz",
        "direction",
        "correctKey",
        "response",
        "correct",
        "omission",
        "rt",
        "turningPoints",
        "thresholdEstimateHz"
    ];

    // CSV header
    let csv = columns.join(",") + "\r\n";

    // CSV rows
    for (const row of experimentData) {

        const values = columns.map(column => {

            const value = row[column] ?? "";

            // Escape CSV fields correctly
            return '"' +
                String(value).replace(/"/g, '""') +
                '"';
        });

        csv += values.join(",") + "\r\n";
    }

    // UTF-8 CSV
    const blob = new Blob(
        ["\uFEFF", csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    const participant =
        String(expInfo["participant"] || "unknown")
            .replace(/[^a-zA-Z0-9_-]/g, "_");

    const date = new Date()
        .toISOString()
        .slice(0, 19)
        .replace(/[:T]/g, "-");

    link.href = url;

    link.download =
        `AuditoryThreshold_${participant}_${date}.csv`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 10000);

    console.log(
        "CSV download initiated:",
        experimentData.length,
        "trials"
    );
}
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(thresholdIntroRoutineBegin());
flowScheduler.add(thresholdIntroRoutineEachFrame());
flowScheduler.add(thresholdIntroRoutineEnd());
const thresholdTrials_DISABLED_TESTLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(thresholdTrials_DISABLED_TESTLoopBegin(thresholdTrials_DISABLED_TESTLoopScheduler));
flowScheduler.add(thresholdTrials_DISABLED_TESTLoopScheduler);
flowScheduler.add(thresholdTrials_DISABLED_TESTLoopEnd);



flowScheduler.add(postTestRoutineBegin());
flowScheduler.add(postTestRoutineEachFrame());
flowScheduler.add(postTestRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);
let audioResources = [];

for (let freq of [250, 500, 1000, 2000]) {

    for (let level = 1; level <= 15; level++) {

        let f = String(freq).padStart(4, "0");
        let l = String(level).padStart(2, "0");

        audioResources.push({
            name: `C_step_up/C_F0_${f}_L${l}_STEPup.wav`,
            path: `C_step_up/C_F0_${f}_L${l}_STEPup.wav`
        });

        audioResources.push({
            name: `D_step_down/D_F0_${f}_L${l}_STEPdown.wav`,
            path: `D_step_down/D_F0_${f}_L${l}_STEPdown.wav`
        });
    }
}

psychoJS.start({
    expName: expName,
    expInfo: expInfo,
    resources: audioResources
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.0';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var thresholdIntroClock;
var text;
var key_resp;
var trialClock;
var remainingFrequencies;
var frequencies;
var frequencyIndex;
var baseFreq;
var baseLevelDiffs;
var level;
var correctStreak;
var lastMove;
var turningLevels;
var turningDiffs;
var trialNumber;
var thresholdLevels;
var thresholdDiffs;
var needFrequencyBreak;
var trialSound;
var trialPrompt;
var trialResponse;
var frequencyBreakClock;
var FrequencyBreakKey;
var FrequencyBreakText;
var postTestClock;
var text_5;
var postTestKey;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "thresholdIntro"
  thresholdIntroClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'In this task, you will hear sounds that change in pitch. After each sound, press the UP arrow if the pitch went up, or the DOWN arrow if the pitch went down. Try to respond as accurately as possible.\n\nPress SPACE to start.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial"
  trialClock = new util.Clock();
  // Run 'Begin Experiment' code from code
  /*  Frequencies to test */
  /*  500 Hz is always tested first. */
  /*  The remaining frequencies are randomized. */
  remainingFrequencies = [250, 1000, 2000];
   
  util.shuffle(remainingFrequencies);
   
  frequencies = [500, ...remainingFrequencies];
   
  frequencyIndex = 0;
  baseFreq = frequencies[frequencyIndex];
   
  baseLevelDiffs = {
      1: 0.500,
      2: 0.707,
      3: 1.000,
      4: 1.414,
      5: 1.999,
      6: 2.826,
      7: 3.996,
      8: 5.648,
      9: 7.984,
      10: 11.282,
      11: 15.937,
      12: 22.501,
      13: 31.748,
      14: 44.754,
      15: 63.008
  };
   
  level = 15;
  correctStreak = 0;
  lastMove = 0;
   
  turningLevels = [];
  turningDiffs = [];
   
  trialNumber = 0;
   
  thresholdLevels = {};
  thresholdDiffs = {};
   
  needFrequencyBreak = false;
  trialSound = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: 1.5,
      });
  trialSound.setVolume(1.0);
  trialSound.isPlaying = false;
  trialSound.isFinished = false;
  trialPrompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'trialPrompt',
    text: 'Did the pitch go up or down?\n\nUp arrow = up\nDown arrow = down\n\nListen to the whole sound before answering.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  trialResponse = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "frequencyBreak"
  frequencyBreakClock = new util.Clock();
  FrequencyBreakKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  FrequencyBreakText = new visual.TextStim({
    win: psychoJS.window,
    name: 'FrequencyBreakText',
    text: 'This part is complete. Press SPACE to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "postTest"
  postTestClock = new util.Clock();
  text_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_5',
    text: 'The test is completed.\nThank you.\n\nPress SPACE to leave.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  postTestKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var thresholdIntroMaxDurationReached;
var _key_resp_allKeys;
var thresholdIntroMaxDuration;
var thresholdIntroComponents;
function thresholdIntroRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'thresholdIntro' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    thresholdIntroClock.reset();
    routineTimer.reset();
    thresholdIntroMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('thresholdIntro.started', globalClock.getTime());
    thresholdIntroMaxDuration = null
    // keep track of which components have finished
    thresholdIntroComponents = [];
    thresholdIntroComponents.push(text);
    thresholdIntroComponents.push(key_resp);
    
    for (const thisComponent of thresholdIntroComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function thresholdIntroRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'thresholdIntro' ---
    // get current time
    t = thresholdIntroClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of thresholdIntroComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function thresholdIntroRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'thresholdIntro' ---
    for (const thisComponent of thresholdIntroComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('thresholdIntro.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "thresholdIntro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var thresholdTrials_DISABLED_TEST;
function thresholdTrials_DISABLED_TESTLoopBegin(thresholdTrials_DISABLED_TESTLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    thresholdTrials_DISABLED_TEST = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 200, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'thresholdTrials_DISABLED_TEST'
    });
    psychoJS.experiment.addLoop(thresholdTrials_DISABLED_TEST); // add the loop to the experiment
    currentLoop = thresholdTrials_DISABLED_TEST;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisThresholdTrials_DISABLED_TEST of thresholdTrials_DISABLED_TEST) {
      snapshot = thresholdTrials_DISABLED_TEST.getSnapshot();
      thresholdTrials_DISABLED_TESTLoopScheduler.add(importConditions(snapshot));
      thresholdTrials_DISABLED_TESTLoopScheduler.add(trialRoutineBegin(snapshot));
      thresholdTrials_DISABLED_TESTLoopScheduler.add(trialRoutineEachFrame());
      thresholdTrials_DISABLED_TESTLoopScheduler.add(trialRoutineEnd(snapshot));
      thresholdTrials_DISABLED_TESTLoopScheduler.add(frequencyBreakRoutineBegin(snapshot));
      thresholdTrials_DISABLED_TESTLoopScheduler.add(frequencyBreakRoutineEachFrame());
      thresholdTrials_DISABLED_TESTLoopScheduler.add(frequencyBreakRoutineEnd(snapshot));
      thresholdTrials_DISABLED_TESTLoopScheduler.add(thresholdTrials_DISABLED_TESTLoopEndIteration(thresholdTrials_DISABLED_TESTLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function thresholdTrials_DISABLED_TESTLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(thresholdTrials_DISABLED_TEST);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function thresholdTrials_DISABLED_TESTLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trialMaxDurationReached;
var currentLevel;
var currentDiff;
var direction;
var folder;
var filename;
var correctKey;
var soundFile;
var _trialResponse_allKeys;
var trialMaxDuration;
var trialComponents;
function trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialClock.reset(routineTimer.getTime());
    routineTimer.add(2.500000);
    trialMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code
    trialNumber += 1;
    
    baseFreq = frequencies[frequencyIndex];
    
    currentLevel = level;
    
    currentDiff =
        baseLevelDiffs[currentLevel] *
        baseFreq / 1000.0;
    
    direction =
        Math.random() < 0.5 ? "up" : "down";
    
    if (direction === "up") {
    
        folder = "C_step_up";
    
        filename =
            `C_F0_${String(baseFreq).padStart(4, "0")}` +
            `_L${String(currentLevel).padStart(2, "0")}` +
            `_STEPup.wav`;
    
        correctKey = "up";
    
    } else {
    
        folder = "D_step_down";
    
        filename =
            `D_F0_${String(baseFreq).padStart(4, "0")}` +
            `_L${String(currentLevel).padStart(2, "0")}` +
            `_STEPdown.wav`;
    
        correctKey = "down";
    }
    
    soundFile = `${folder}/${filename}`;
    trialSound.isFinished = false;
    trialSound.setValue(soundFile);
    trialSound.secs=1.5;
    trialSound.setVolume(1.0);
    trialResponse.keys = undefined;
    trialResponse.rt = undefined;
    _trialResponse_allKeys = [];
    psychoJS.experiment.addData('trial.started', globalClock.getTime());
    trialMaxDuration = null
    // keep track of which components have finished
    trialComponents = [];
    trialComponents.push(trialSound);
    trialComponents.push(trialPrompt);
    trialComponents.push(trialResponse);
    
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trial' ---
    // get current time
    t = trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (trialSound.status === STARTED) {
        trialSound.isPlaying = true;
        if (t >= (trialSound.getDuration() + trialSound.tStart)) {
            trialSound.isFinished = true;
        }
    }
    // start/stop trialSound
    if (t >= 0.5 && trialSound.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      trialSound.tStart = t;  // (not accounting for frame time here)
      trialSound.frameNStart = frameN;  // exact frame index
      
      trialSound.play();  // start the sound (it finishes automatically)
      trialSound.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0.5 + 1.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (trialSound.status === PsychoJS.Status.STARTED && t >= frameRemains || trialSound.isFinished) {
      // keep track of stop time/frame for later
      trialSound.tStop = t;  // not accounting for scr refresh
      trialSound.frameNStop = frameN;  // exact frame index
      // update status
      trialSound.status = PsychoJS.Status.FINISHED;
      // stop playback
      trialSound.stop();
    }
    
    // *trialPrompt* updates
    if (t >= 0.0 && trialPrompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      trialPrompt.tStart = t;  // (not accounting for frame time here)
      trialPrompt.frameNStart = frameN;  // exact frame index
      
      trialPrompt.setAutoDraw(true);
    }
    
    
    // if trialPrompt is active this frame...
    if (trialPrompt.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (trialPrompt.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      trialPrompt.tStop = t;  // not accounting for scr refresh
      trialPrompt.frameNStop = frameN;  // exact frame index
      // update status
      trialPrompt.status = PsychoJS.Status.FINISHED;
      trialPrompt.setAutoDraw(false);
    }
    
    
    // *trialResponse* updates
    if (t >= 1.2 && trialResponse.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      trialResponse.tStart = t;  // (not accounting for frame time here)
      trialResponse.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { trialResponse.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { trialResponse.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { trialResponse.clearEvents(); });
    }
    frameRemains = 1.2 + 1.3 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (trialResponse.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      trialResponse.tStop = t;  // not accounting for scr refresh
      trialResponse.frameNStop = frameN;  // exact frame index
      // update status
      trialResponse.status = PsychoJS.Status.FINISHED;
      frameRemains = 1.2 + 1.3 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (trialResponse.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        trialResponse.tStop = t;  // not accounting for scr refresh
        trialResponse.frameNStop = frameN;  // exact frame index
        // update status
        trialResponse.status = PsychoJS.Status.FINISHED;
        trialResponse.status = PsychoJS.Status.FINISHED;
          }
        
      }
      
      // if trialResponse is active this frame...
      if (trialResponse.status === PsychoJS.Status.STARTED) {
        let theseKeys = trialResponse.getKeys({
          keyList: typeof ['up','down'] === 'string' ? [['up','down']] : ['up','down'], 
          waitRelease: false
        });
        _trialResponse_allKeys = _trialResponse_allKeys.concat(theseKeys);
        if (_trialResponse_allKeys.length > 0) {
          trialResponse.keys = _trialResponse_allKeys[0].name;  // just the first key pressed
          trialResponse.rt = _trialResponse_allKeys[0].rt;
          trialResponse.duration = _trialResponse_allKeys[0].duration;
          // was this correct?
          if (trialResponse.keys == correctKey) {
              trialResponse.corr = 1;
          } else {
              trialResponse.corr = 0;
          }
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of trialComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
var nextLevel;
function trialRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'trial' ---
      for (const thisComponent of trialComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('trial.stopped', globalClock.getTime());
      // Run 'End Routine' code from code
      let omission =
          (trialResponse.keys === undefined ||
           trialResponse.keys === null ||
           trialResponse.keys === "") ? 1 : 0;
      
      let wasCorrect =
          omission === 0 &&
          trialResponse.corr === 1;
      
      let nextLevel = level;
      
      if (wasCorrect) {
      
          correctStreak += 1;
      
          if (correctStreak >= 2) {
      
              nextLevel = Math.max(1, level - 1);
      
              correctStreak = 0;
          }
      
      } else {
      
          nextLevel = Math.min(15, level + 1);
      
          correctStreak = 0;
      }
      
      let movement = nextLevel - level;
      
      if (movement !== 0) {
      
          if (lastMove !== 0 && movement !== lastMove) {
      
              turningLevels.push(currentLevel);
              turningDiffs.push(currentDiff);
          }
      
          lastMove = movement;
      }
      
      level = nextLevel;
      
      
      psychoJS.experiment.addData("omission", omission);
      
      psychoJS.experiment.addData(
          "threshold_base_frequency", baseFreq
      );
      
      psychoJS.experiment.addData(
          "threshold_level", currentLevel
      );
      
      psychoJS.experiment.addData(
          "threshold_next_level", level
      );
      
      psychoJS.experiment.addData(
          "threshold_direction", direction
      );
      
      psychoJS.experiment.addData(
          "threshold_frequency_difference_hz", currentDiff
      );
      
      psychoJS.experiment.addData(
          "threshold_turning_points", turningDiffs.length
      );
      
// ============================================
// STORE TRIAL DATA FOR CSV
// ============================================

const trialOmission =
    trialResponse.keys === undefined ||
    trialResponse.keys === null ||
    trialResponse.keys === "";

const trialCorrect =
    !trialOmission &&
    trialResponse.corr === 1;

// Calculate threshold when six reversals are reached
const trialThreshold =
    turningDiffs.length >= 6
        ? turningDiffs.reduce((a, b) => a + b, 0) /
          turningDiffs.length
        : "";

experimentData.push({

    participant: expInfo["participant"],

    session: expInfo["session"],

    trial: trialNumber,

    frequency: baseFreq,

    frequencyIndex: frequencyIndex + 1,

    level: currentLevel,

    nextLevel: level,

    frequencyDifferenceHz: currentDiff,

    direction: direction,

    correctKey: correctKey,

    response: trialOmission
        ? ""
        : trialResponse.keys,

    correct: trialCorrect ? 1 : 0,

    omission: trialOmission ? 1 : 0,

    rt: trialOmission
        ? ""
        : trialResponse.rt,

    turningPoints: turningDiffs.length,

    thresholdEstimateHz: trialThreshold

});

console.log(
    "Trial saved:",
    experimentData.length,
    "Frequency:",
    baseFreq,
    "Level:",
    currentLevel,
    "Correct:",
    trialCorrect,
    "Omission:",
    trialOmission
);
      if (turningDiffs.length >= 6) {
      
          let thresholdEstimate =
              turningDiffs.reduce((a, b) => a + b, 0) /
              turningDiffs.length;
      
          thresholdDiffs[baseFreq] = thresholdEstimate;
      
          thresholdLevels[baseFreq] = Math.round(
              turningLevels.reduce((a, b) => a + b, 0) /
              turningLevels.length
          );
      
          psychoJS.experiment.addData(
              "threshold_mean_difference_hz",
              thresholdEstimate
          );
      
          if (frequencyIndex < frequencies.length - 1) {
      
              frequencyIndex += 1;
      
              needFrequencyBreak = true;
      
              level = 15;
              correctStreak = 0;
              lastMove = 0;
      
              turningLevels = [];
              turningDiffs = [];
      
          } else {
      
              thresholdTrials_DISABLED_TEST.finished = true;
          }
      
      } else {
      
          psychoJS.experiment.addData(
              "threshold_mean_difference_hz",
              ""
          );
      }
      trialSound.stop();  // ensure sound has stopped at end of Routine
      // was no response the correct answer?!
      if (trialResponse.keys === undefined) {
        if (['None','none',undefined].includes(correctKey)) {
           trialResponse.corr = 1;  // correct non-response
        } else {
           trialResponse.corr = 0;  // failed to respond (incorrectly)
        }
      }
      // store data for current loop
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(trialResponse.corr, level);
      }
      psychoJS.experiment.addData('trialResponse.keys', trialResponse.keys);
      psychoJS.experiment.addData('trialResponse.corr', trialResponse.corr);
      if (typeof trialResponse.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('trialResponse.rt', trialResponse.rt);
          psychoJS.experiment.addData('trialResponse.duration', trialResponse.duration);
          }
      
      trialResponse.stop();
      if (routineForceEnded) {
          routineTimer.reset();} else if (trialMaxDurationReached) {
          trialClock.add(trialMaxDuration);
      } else {
          trialClock.add(2.500000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var frequencyBreakMaxDurationReached;
var _FrequencyBreakKey_allKeys;
var frequencyBreakMaxDuration;
var frequencyBreakComponents;
function frequencyBreakRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'frequencyBreak' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      frequencyBreakClock.reset();
      routineTimer.reset();
      frequencyBreakMaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from code_4
      if (!needFrequencyBreak) {
          continueRoutine = false;
      } else {
          needFrequencyBreak = false;
      }
      FrequencyBreakKey.keys = undefined;
      FrequencyBreakKey.rt = undefined;
      _FrequencyBreakKey_allKeys = [];
      psychoJS.experiment.addData('frequencyBreak.started', globalClock.getTime());
      frequencyBreakMaxDuration = null
      // keep track of which components have finished
      frequencyBreakComponents = [];
      frequencyBreakComponents.push(FrequencyBreakKey);
      frequencyBreakComponents.push(FrequencyBreakText);
      
      for (const thisComponent of frequencyBreakComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  
function frequencyBreakRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'frequencyBreak' ---
      // get current time
      t = frequencyBreakClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *FrequencyBreakKey* updates
      if (t >= 0.0 && FrequencyBreakKey.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        FrequencyBreakKey.tStart = t;  // (not accounting for frame time here)
        FrequencyBreakKey.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { FrequencyBreakKey.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { FrequencyBreakKey.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { FrequencyBreakKey.clearEvents(); });
      }
      
      // if FrequencyBreakKey is active this frame...
      if (FrequencyBreakKey.status === PsychoJS.Status.STARTED) {
        let theseKeys = FrequencyBreakKey.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _FrequencyBreakKey_allKeys = _FrequencyBreakKey_allKeys.concat(theseKeys);
        if (_FrequencyBreakKey_allKeys.length > 0) {
          FrequencyBreakKey.keys = _FrequencyBreakKey_allKeys[_FrequencyBreakKey_allKeys.length - 1].name;  // just the last key pressed
          FrequencyBreakKey.rt = _FrequencyBreakKey_allKeys[_FrequencyBreakKey_allKeys.length - 1].rt;
          FrequencyBreakKey.duration = _FrequencyBreakKey_allKeys[_FrequencyBreakKey_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      
      // *FrequencyBreakText* updates
      if (t >= 0.0 && FrequencyBreakText.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        FrequencyBreakText.tStart = t;  // (not accounting for frame time here)
        FrequencyBreakText.frameNStart = frameN;  // exact frame index
        
        FrequencyBreakText.setAutoDraw(true);
      }
      
      
      // if FrequencyBreakText is active this frame...
      if (FrequencyBreakText.status === PsychoJS.Status.STARTED) {
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of frequencyBreakComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function frequencyBreakRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'frequencyBreak' ---
      for (const thisComponent of frequencyBreakComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('frequencyBreak.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(FrequencyBreakKey.corr, level);
      }
      psychoJS.experiment.addData('FrequencyBreakKey.keys', FrequencyBreakKey.keys);
      if (typeof FrequencyBreakKey.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('FrequencyBreakKey.rt', FrequencyBreakKey.rt);
          psychoJS.experiment.addData('FrequencyBreakKey.duration', FrequencyBreakKey.duration);
          routineTimer.reset();
          }
      
      FrequencyBreakKey.stop();
      // the Routine "frequencyBreak" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var postTestMaxDurationReached;
var testPhase;
var trialsAtLevel;
var _postTestKey_allKeys;
var postTestMaxDuration;
var postTestComponents;
function postTestRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'postTest' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      postTestClock.reset();
      routineTimer.reset();
      postTestMaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from code_3
      testPhase = "posttest";
      remainingFrequencies = [250, 1000, 2000];
      util.shuffle(remainingFrequencies);
      frequencies = ([500] + remainingFrequencies);
      frequencyIndex = 0;
      baseFreq = frequencies[frequencyIndex];
      thresholdLevels = {};
      thresholdDiffs = {};
      level = 15;
      correctStreak = 0;
      trialsAtLevel = 0;
      lastMove = 0;
      turningLevels = [];
      turningDiffs = [];
      console.log("POST-TEST FREQUENCY ORDER:", frequencies);
      
      postTestKey.keys = undefined;
      postTestKey.rt = undefined;
      _postTestKey_allKeys = [];
      psychoJS.experiment.addData('postTest.started', globalClock.getTime());
      postTestMaxDuration = null
      // keep track of which components have finished
      postTestComponents = [];
      postTestComponents.push(text_5);
      postTestComponents.push(postTestKey);
      
      for (const thisComponent of postTestComponents)
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
      return Scheduler.Event.NEXT;
    }
  }
  
  
function postTestRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'postTest' ---
      // get current time
      t = postTestClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_5* updates
      if (t >= 0 && text_5.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_5.tStart = t;  // (not accounting for frame time here)
        text_5.frameNStart = frameN;  // exact frame index
        
        text_5.setAutoDraw(true);
      }
      
      
      // if text_5 is active this frame...
      if (text_5.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *postTestKey* updates
      if (t >= 0.0 && postTestKey.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        postTestKey.tStart = t;  // (not accounting for frame time here)
        postTestKey.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { postTestKey.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { postTestKey.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { postTestKey.clearEvents(); });
      }
      
      // if postTestKey is active this frame...
      if (postTestKey.status === PsychoJS.Status.STARTED) {
        let theseKeys = postTestKey.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _postTestKey_allKeys = _postTestKey_allKeys.concat(theseKeys);
        if (_postTestKey_allKeys.length > 0) {
          postTestKey.keys = _postTestKey_allKeys[_postTestKey_allKeys.length - 1].name;  // just the last key pressed
          postTestKey.rt = _postTestKey_allKeys[_postTestKey_allKeys.length - 1].rt;
          postTestKey.duration = _postTestKey_allKeys[_postTestKey_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      for (const thisComponent of postTestComponents)
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
          break;
        }
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function postTestRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'postTest' ---
      for (const thisComponent of postTestComponents) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      }
      psychoJS.experiment.addData('postTest.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(postTestKey.corr, level);
      }
      psychoJS.experiment.addData('postTestKey.keys', postTestKey.keys);
      if (typeof postTestKey.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('postTestKey.rt', postTestKey.rt);
          psychoJS.experiment.addData('postTestKey.duration', postTestKey.duration);
          routineTimer.reset();
          }
      
      postTestKey.stop();
      // the Routine "postTest" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
function importConditions(currentLoop) {
    return async function () {
      psychoJS.importAttributes(currentLoop.getCurrentTrial());
      return Scheduler.Event.NEXT;
      };
  }
  
  
async function quitPsychoJS(message, isCompleted) {

    // Save any remaining PsychoJS data
    if (psychoJS.experiment.isEntryEmpty()) {
        psychoJS.experiment.nextEntry();
    }

    // ========================================
    // DOWNLOAD CSV AT NORMAL EXPERIMENT END
    // ========================================

    if (isCompleted && experimentData.length > 0) {

        console.log(
            "Experiment completed.",
            "Downloading CSV..."
        );

        downloadExperimentCSV();
    }

    // Close PsychoJS window
    psychoJS.window.close();

    psychoJS.quit({
        message: message,
        isCompleted: isCompleted
    });

    return Scheduler.Event.QUIT;
}
