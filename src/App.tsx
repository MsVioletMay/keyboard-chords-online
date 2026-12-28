import React from 'react';

import InformationModal from "./components/informationModal.tsx";
import ScreenWidthChecker from "./components/screenWidthChecker.tsx";

import cKeyImage from "./assets/cKeyActive.png"
import dKeyImage from "./assets/dKeyActive.png"
import eKeyImage from "./assets/eKeyActive.png"
import fKeyImage from "./assets/fKeyActive.png"
import gKeyImage from "./assets/gKeyActive.png"
import aKeyImage from "./assets/aKeyActive.png"
import bKeyImage from "./assets/bKeyActive.png"
import sharpKeyImage from "./assets/sharpKeyActive.png"
import cKeyFullImage from "./assets/cKeyFullActive.png"

import musicStaffImage from "./assets/music-staff.png"
import ledgerLineImage from "./assets/ledger-line-transparent.png"
import trebleClefImage from "./assets/treble-clef-transparent.png"
import wholeNoteImage from "./assets/whole-note-transparent.png"
import sharpSignImage from "./assets/sharp-symbol-transparent.png"
import flatSignImage from "./assets/flat-symbol-transparent.png"



import './App.css'


// Define function for modal pop-up window and its associated toggle button
function ModalToggle() {
  //
  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
      setOpen(false);
  };

  const handleOpen = () => {
      setOpen(true);
  };

  //
  return (
    <div className="modal-button-container">

      <button className="modal-button" type="button" onClick={handleOpen}>
        <span className="modal-button-text">About</span>
      </button>

      <InformationModal isOpen={open} onClose={handleClose}>
        <>
          <h2 className="tooltip-title">How to use this app:</h2>
          <p className="tooltip-text">It's easy! Just click or tap on a piano key to add or remove a note onto the music staff. Once 3 or more notes are selected, the chord label text will update with the current chord form displayed, if applicable.</p>
          <h2 className="tooltip-about">About</h2>
          <p className="tooltip-text">This app was originally made to help a friend who was learning the piano understand how a key on the keyboard relates to its accompanying note written on a piece of sheet music.</p>
          <p className="tooltip-text">Click <a className="link-out" href="https://violetmay.dev">here</a> to see the rest of my work!</p>
          <p className="tooltip-text">Click anywhere else to return to the app.</p>
          <p className="tooltip-text">Made by <a className="link-out" href="https://violetmay.dev">Violet</a></p>
        </>
      </InformationModal>
      
    </div>
  );
};



// Create map of keys and numbers (one for each musical half step)
const pianoKeyMap = new Map();
pianoKeyMap.set("c1Key", 1);
pianoKeyMap.set("cSharp1Key", 2);
pianoKeyMap.set("d1Key", 3);
pianoKeyMap.set("dSharp1Key", 4);
pianoKeyMap.set("e1Key", 5);
pianoKeyMap.set("f1Key", 6);
pianoKeyMap.set("fSharp1Key", 7);
pianoKeyMap.set("g1Key", 8);
pianoKeyMap.set("gSharp1Key", 9);
pianoKeyMap.set("a1Key", 10);
pianoKeyMap.set("aSharp1Key", 11);
pianoKeyMap.set("b1Key", 12);
pianoKeyMap.set("c2Key", 13);
pianoKeyMap.set("cSharp2Key", 14);
pianoKeyMap.set("d2Key", 15);
pianoKeyMap.set("dSharp2Key", 16);
pianoKeyMap.set("e2Key", 17);
pianoKeyMap.set("f2Key", 18);
pianoKeyMap.set("fSharp2Key", 19);
pianoKeyMap.set("g2Key", 20);
pianoKeyMap.set("gSharp2Key", 21);
pianoKeyMap.set("a2Key", 22);
pianoKeyMap.set("aSharp2Key", 23);
pianoKeyMap.set("b2Key", 24);
pianoKeyMap.set("c3Key", 25);
pianoKeyMap.set("cSharp3Key", 26);
pianoKeyMap.set("d3Key", 27);
pianoKeyMap.set("dSharp3Key", 28);
pianoKeyMap.set("e3Key", 29);
pianoKeyMap.set("f3Key", 30);
pianoKeyMap.set("fSharp3Key", 31);
pianoKeyMap.set("g3Key", 32);
pianoKeyMap.set("gSharp3Key", 33);
pianoKeyMap.set("a3Key", 34);
pianoKeyMap.set("aSharp3Key", 35);
pianoKeyMap.set("b3Key", 36);
pianoKeyMap.set("c4Key", 37);



// Create map of numbers and notes (one for each musical half step)
const noteToWrapperMap = new Map();
noteToWrapperMap.set(1, "c1NoteWrapper");
noteToWrapperMap.set(2, "d1FlatNoteWrapper");
noteToWrapperMap.set(3, "d1NoteWrapper");
noteToWrapperMap.set(4, "e1FlatNoteWrapper");
noteToWrapperMap.set(5, "e1NoteWrapper");
noteToWrapperMap.set(6, "f1NoteWrapper");
noteToWrapperMap.set(7, "g1FlatNoteWrapper");
noteToWrapperMap.set(8, "g1NoteWrapper");
noteToWrapperMap.set(9, "a1FlatNoteWrapper");
noteToWrapperMap.set(10, "a1NoteWrapper");
noteToWrapperMap.set(11, "b1FlatNoteWrapper");
noteToWrapperMap.set(12, "b1NoteWrapper");
noteToWrapperMap.set(13, "c2NoteWrapper");
noteToWrapperMap.set(14, "d2FlatNoteWrapper");
noteToWrapperMap.set(15, "d2NoteWrapper");
noteToWrapperMap.set(16, "e2FlatNoteWrapper");
noteToWrapperMap.set(17, "e2NoteWrapper");
noteToWrapperMap.set(18, "f2NoteWrapper");
noteToWrapperMap.set(19, "g2FlatNoteWrapper");
noteToWrapperMap.set(20, "g2NoteWrapper");
noteToWrapperMap.set(21, "a2FlatNoteWrapper");
noteToWrapperMap.set(22, "a2NoteWrapper");
noteToWrapperMap.set(23, "b2FlatNoteWrapper");
noteToWrapperMap.set(24, "b2NoteWrapper");
noteToWrapperMap.set(25, "c3NoteWrapper");
noteToWrapperMap.set(26, "d3FlatNoteWrapper");
noteToWrapperMap.set(27, "d3NoteWrapper");
noteToWrapperMap.set(28, "e3FlatNoteWrapper");
noteToWrapperMap.set(29, "e3NoteWrapper");
noteToWrapperMap.set(30, "f3NoteWrapper");
noteToWrapperMap.set(31, "g3FlatNoteWrapper");
noteToWrapperMap.set(32, "g3NoteWrapper");
noteToWrapperMap.set(33, "a3FlatNoteWrapper");
noteToWrapperMap.set(34, "a3NoteWrapper");
noteToWrapperMap.set(35, "b3FlatNoteWrapper");
noteToWrapperMap.set(36, "b3NoteWrapper");
noteToWrapperMap.set(37, "c4NoteWrapper");



// Define unicode characters for sharp and flat symbols
let unicodeSharp = "\u266F";

let unicodeFlat = "\u266D";



// Create an empty array of values corresponding to all active notes (one for each musical half step)
let activeNotesArray: number[] = [];



// Define breakpoints for ledger line displays
const ledgerLineBelow4Values = [1, 2, 3];
const ledgerLineBelow3Values = [4, 5, 6];
const ledgerLineBelow2Values = [7, 8, 9, 10];
const ledgerLineBelow1Values = [11, 12, 13];
const ledgerLineAbove1Values = [33, 34, 35, 36];
const ledgerLineAbove2Values = [37];







// Keyboard click function
const handleClick = (event: React.MouseEvent) => {

  // Find HTML id of key image
  let buttonId = event.currentTarget.getAttribute("id");

  // Log the id of the clicked button (for debugging)
  console.log(buttonId); 

  // Establish corresponding note's value for clicked button
  let clickedNote = pianoKeyMap.get(buttonId);

  // Log the note's value (for debugging)
  console.log(clickedNote);

  // Find HTML id of the corresponding note's image wrapper
  let clickedNoteWrapperId = noteToWrapperMap.get(clickedNote);

  // Log the id of the corressponding note's image wrapper(for debugging)
  console.log(clickedNoteWrapperId);

  // Establish error logging for invalid note / key combinations
  let isErrored = false;

  // Log the state of isErrored (for debugging)
  console.log(isErrored);

  // 
  


  // Toggle classNames for active piano key buttons
  if (buttonId !== null ) {

    let clickedKey = document.getElementById(buttonId);
    if (clickedKey !== null ) {
      
      if (clickedKey.classList.contains("active-key")) {
        clickedKey.classList.remove("active-key")
      } else {
        clickedKey.classList.add("active-key")
      }
      
    }

  }



  // Check if activeNotesArray already contains the current note's value
  let isNoteAlreadyActive = activeNotesArray.includes(clickedNote);
  // Log true/false status of current note value (for debugging)
  console.log(isNoteAlreadyActive);



  // Add or remove note value from the active notes array, then toggle classNames for the note's corresponding image wrapper
  if (isNoteAlreadyActive == false) {

    activeNotesArray.push(clickedNote);

    // Paste addition code here
    
  } else {

    function removeItem(spliceArray: any, spliceNote: any) {

    let index = spliceArray.indexOf(spliceNote);
      if (index > -1) {
        spliceArray.splice(index, 1);
      }

    return spliceArray;
    
    }

    removeItem(activeNotesArray, clickedNote);

    // Paste removal code here

  }
  // Log active notes array pre-sorting (for debugging)
  console.log(activeNotesArray);



  // Bianary sort all note values numerically
  function binarySort(toSortArray: Array<any>) {

    for (let i = 1; i < toSortArray.length; i++) {

        let arrayKey = toSortArray[i];
        let j = i - 1;

        while (j >= 0 && toSortArray[j] > arrayKey) {

          toSortArray[j + 1] = toSortArray[j];
          j = j - 1;

        }

        toSortArray[j + 1] = arrayKey;

    }
  }

  binarySort(activeNotesArray);
  // Log active notes array post-sorting (for debugging)
  console.log(activeNotesArray);



  // Clear all note and sign visibility
  let visibleNotesAndSigns = document.querySelectorAll(".active-note-wrapper");
  visibleNotesAndSigns.forEach((note) => {
    note.classList.remove("active-note-wrapper");
  });



  // Begin error checking for invalid sets of notes

  // Check that the active note array contains at least 3 numbers
  if (activeNotesArray.length >= 3) {

    // Begin checking the array with a loop
    for (let i = 0; i < (activeNotesArray.length - 2); i++) {
      
      // Check for "1-2-3" patterns on appropriate starting notes
      if (activeNotesArray[i] == 1 || activeNotesArray[i] == 3 || activeNotesArray[i] == 6 || activeNotesArray[i] == 8 || activeNotesArray[i] == 10 || activeNotesArray[i] == 13 || activeNotesArray[i] == 15 || activeNotesArray[i] == 18 || activeNotesArray[i] == 20 || activeNotesArray[i] == 22 || activeNotesArray[i] == 25 || activeNotesArray[i] == 27 || activeNotesArray[i] == 30 || activeNotesArray[i] == 32 || activeNotesArray[i] == 34) {

        // 
        if (activeNotesArray[i + 1] == activeNotesArray[i] + 1 && activeNotesArray[i + 2] == activeNotesArray[i] + 2) {
            console.log("1-2-3 Error");
            isErrored = true;
        }
      }

      // Check for "1-3-4" patterns on appropriate starting notes
      else if (activeNotesArray[i] == 2 || activeNotesArray[i] == 7 || activeNotesArray[i] == 9 || activeNotesArray[i] == 14 || activeNotesArray[i] == 19 || activeNotesArray[i] == 21 || activeNotesArray[i] == 26 || activeNotesArray[i] == 31 ||activeNotesArray[i] == 33) {

        // 
        if (activeNotesArray[i + 1] == activeNotesArray[i] + 2 && activeNotesArray[i + 2] == activeNotesArray[i] + 3) {
            console.log("1-3-4 Error");
            isErrored = true;
        }
      }
    }
  }



  if (isErrored === true) {
    document.getElementById("chord-label")!.innerHTML = "Error - Cannot draw the current selection of notes (Invalid Chord)";
  }
  else {
    
    // Iterate through the active notes array and add visibility classNames to all applicable notes and signs
    for (let i = 0; i <= activeNotesArray.length; i++) {

      let currentNoteVisibilityCheck = noteToWrapperMap.get(activeNotesArray[i]);

      let activeNoteWrapper = document.getElementById(currentNoteVisibilityCheck);

      if (activeNoteWrapper !== null ) {
        if (activeNotesArray[i] === 2) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("d1FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 4) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("e1FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 7) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("g1FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 9) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("a1FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 11) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("b1FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 14) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("d2FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 16) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("e2FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 19) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("g2FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 21) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("a2FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 23) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("b2FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 26) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("d3FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 28) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("e3FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 31) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("g3FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 33) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("a3FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        if (activeNotesArray[i] === 35) {
          activeNoteWrapper.classList.add("active-note-wrapper");
          document.getElementById("b3FlatSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          activeNoteWrapper.classList.add("active-note-wrapper");
        }
      }

    }  






    // Check active notes array for sharp/flat symbol usage and resolve any conflicts
    for (let i = 0; i < activeNotesArray.length; i++) {

      let j = 0;
      if (i !== activeNotesArray.length - 1) {
        j = activeNotesArray[i + 1];
      }
      // Check each note for sharp/flat key numbers (2, 4, 7, 9, 11, 14, 16, 19, 21, 23, 26, 28, 31, 33, 35)
      if (activeNotesArray[i] === 2) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("d1FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d1FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("c1SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("c1SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("d1FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d1FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("c1SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("c1SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 4) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("e1FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("e1FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d1SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d1SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("e1FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("e1FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d1SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d1SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 7) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("g1FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g1FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("f1SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("f1SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("g1FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g1FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("f1SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("f1SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 9) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("a1FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a1FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g1SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g1SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("a1FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a1FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g1SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g1SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 11) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("b1FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("b1FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a1SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a1SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("b1FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("b1FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a1SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a1SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 14) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("d2FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d2FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("c2SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("c2SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("d2FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d2FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("c2SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("c2SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 16) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("e2FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("e2FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d2SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d2SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("e2FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("e2FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d2SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d2SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 19) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("g2FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g2FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("f2SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("f2SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("g2FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g2FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("f2SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("f2SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 21) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("a2FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a2FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g2SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g2SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("a2FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a2FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g2SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g2SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 23) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("b2FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("b2FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a2SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a2SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("b2FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("b2FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a2SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a2SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 26) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("d3FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d3FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("c3SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("c3SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("d3FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d3FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("c3SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("c3SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 28) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("e3FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("e3FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d3SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d3SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("e3FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("e3FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("d3SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("d3SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 31) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("g3FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g3FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("f3SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("f3SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("g3FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g3FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("f3SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("f3SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 33) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("a3FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a3FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g3SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g3SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("a3FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a3FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("g3SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("g3SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
      else if (activeNotesArray[i] === 35) {
        if (j === activeNotesArray[i] + 1) {
          document.getElementById("b3FlatNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("b3FlatSignWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a3SharpNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a3SharpSignWrapper")?.classList.add("active-note-wrapper");
        }
        else {
          document.getElementById("b3FlatNoteWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("b3FlatSignWrapper")?.classList.add("active-note-wrapper");
          document.getElementById("a3SharpNoteWrapper")?.classList.remove("active-note-wrapper");
          document.getElementById("a3SharpSignWrapper")?.classList.remove("active-note-wrapper");
        }
      }
    }



    // Clear all existing horizontal modifier classes from notes
    let offsetNotes = document.querySelectorAll(".note-half-offset");
    offsetNotes.forEach((note) => {
      note.classList.remove("note-half-offset");
    });
    
    let noteIsLeft = true;

    // Check for notes immediately after the first (and subsequent) note(s) and offset the following note image horizontally if needed
    
    for (let i = 1; i < activeNotesArray.length; i++) {

      let j = activeNotesArray[i - 1];
      let offsetNoteWrapper = noteToWrapperMap.get(activeNotesArray[i]);
      let offsetCheckNote = activeNotesArray[i];


      // Check note proximity distance

      // Proximity check: A sharp
      if ((activeNotesArray[i] == 11 && document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || activeNotesArray[i] == 23 && document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper") || activeNotesArray[i] == 35 && document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
        console.log("Proximity check: A sharp");
        if (j == offsetCheckNote - 1 || j == offsetCheckNote - 2 || j == offsetCheckNote - 3 || j == offsetCheckNote - 4) {
          if (noteIsLeft == true) {
            noteIsLeft = false;
            if (activeNotesArray[i] == 11) {
            document.getElementById("a1SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 23) {
            document.getElementById("a2SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 35) {
            document.getElementById("a3SharpNoteWrapper")?.classList.add("note-half-offset");
            }
          } 
          else if (noteIsLeft == false) {
            console.log("note doesn't need to be offset")
            noteIsLeft = true;
          }
        }
        else if (noteIsLeft == false) {
          noteIsLeft = true;
        } 
      }
      // Proximity check: C sharp, D sharp, F sharp, or G sharp
      else if ((activeNotesArray[i] == 2 && document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 4 && document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 7 && document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 9 && document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 14 && document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 16 && document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 19 && document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 21 && document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 26 && document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 28 && document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 31 && document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) || (activeNotesArray[i] == 33 && document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper"))) {
        console.log("Proximity check: C sharp, D sharp, F sharp, or G sharp");
        if (j == offsetCheckNote - 1 || j == offsetCheckNote - 2 || j == offsetCheckNote - 3) {
          console.log("G#DEBUG1")
          if (noteIsLeft == true) {
            console.log("G#DEBUG2")
            noteIsLeft = false;
            if (activeNotesArray[i] == 2) {
              document.getElementById("c1SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 4) {
              document.getElementById("d1SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 7) {
              document.getElementById("f1SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 9) {
              document.getElementById("g1SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 14) {
              document.getElementById("c2SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 16) {
              document.getElementById("d2SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 19) {
              document.getElementById("f2SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 21) {
              document.getElementById("g2SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 26) {
              document.getElementById("c3SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 28) {
              document.getElementById("d3SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 31) {
              document.getElementById("f3SharpNoteWrapper")?.classList.add("note-half-offset");
            }
            else if (activeNotesArray[i] == 33) {
              document.getElementById("g3SharpNoteWrapper")?.classList.add("note-half-offset");
            }
          } 
          else if (noteIsLeft == false) {
            console.log("note doesn't need to be offset")
            noteIsLeft = true;
          }
        }
        else if (noteIsLeft == false) {
          noteIsLeft = true;
        } 
      }
      else if (activeNotesArray[i] == 2 || activeNotesArray[i] == 7 || activeNotesArray[i] == 14 || activeNotesArray[i] == 19 || activeNotesArray[i] == 26 || activeNotesArray[i] == 31) {
        console.log("Proximity check: D flat or G flat");
        if (j == offsetCheckNote - 1) {
          if (noteIsLeft == true) {
            noteIsLeft = false;
            document.getElementById(offsetNoteWrapper)!.classList.add("note-half-offset");
          } 
          else if (noteIsLeft == false) {
            console.log("note doesn't need to be offset")
            noteIsLeft = true;
          }
        }
        else if (noteIsLeft == false) {
          noteIsLeft = true;
        } 
      }
      // Proximity check: C, D, F, G, B flat, A flat, or E flat
      else if (activeNotesArray[i] == 13 || activeNotesArray[i] == 25 || activeNotesArray[i] == 37 || activeNotesArray[i] == 3 || activeNotesArray[i] == 15 || activeNotesArray[i] == 27 || activeNotesArray[i] == 6 || activeNotesArray[i] == 18 || activeNotesArray[i] == 30 || activeNotesArray[i] == 8 || activeNotesArray[i] == 20 || activeNotesArray[i] == 32 || activeNotesArray[i] == 11 || activeNotesArray[i] == 23 || activeNotesArray[i] == 35 || activeNotesArray[i] == 9 || activeNotesArray[i] == 21 || activeNotesArray[i] == 33 || activeNotesArray[i] == 4 || activeNotesArray[i] == 16 || activeNotesArray[i] == 25 || activeNotesArray[i] == 28) {
        console.log("Proximity check: C, D, F, G, B flat, A flat, or E flat");
        if (j == offsetCheckNote - 1 || j == offsetCheckNote - 2) {
          if (noteIsLeft == true) {
            noteIsLeft = false;
            document.getElementById(offsetNoteWrapper)!.classList.add("note-half-offset");
          } 
          else if (noteIsLeft == false) {
            console.log("note doesn't need to be offset")
            noteIsLeft = true;
          }
        }
        else if (noteIsLeft == false) {
          noteIsLeft = true;
        } 
      }
      // Proximity check: E, A, or B
      else if (activeNotesArray[i] == 5 || activeNotesArray[i] == 17 || activeNotesArray[i] == 29 || activeNotesArray[i] == 10 || activeNotesArray[i] == 22 || activeNotesArray[i] == 34 || activeNotesArray[i] == 12 || activeNotesArray[i] == 24 || activeNotesArray[i] == 36) {
        console.log("Proximity check: E, A, or B");
        if (j == offsetCheckNote - 1 || j == offsetCheckNote - 2 || j == offsetCheckNote - 3) {
          if (noteIsLeft == true) {
            noteIsLeft = false;
            document.getElementById(offsetNoteWrapper)!.classList.add("note-half-offset");
          } 
          else if (noteIsLeft == false) {
            console.log("note doesn't need to be offset")
            noteIsLeft = true;
          }
        }
        else if (noteIsLeft == false) {
          noteIsLeft = true;
        } 
      }
      

    }



    // TO-DO: check screenshot for clash of same-note sharp and flat, then solve by changing first flat to a sharp



    // Solve number of sharp/flat symbols, for horizontal offeset
      // Using the same active note array numbers, check to see how many sharp/flat symbols are being drawn in TOTAL
      // Then, assign a class to each appropriate sharp/flat symbol to offset it to the left
        // Each subsequent symbol will be offset by ((n) x number of sharps/flats) distance, where (n) is the default offset value
    let sharpsAndFlats = document.querySelectorAll(".sharp-or-flat-sign");
    sharpsAndFlats.forEach((symbol) => {
      symbol.classList.remove("sharp-flat-offset-1");
      symbol.classList.remove("sharp-flat-offset-2");
      symbol.classList.remove("sharp-flat-offset-3");
      symbol.classList.remove("sharp-flat-offset-4");
      symbol.classList.remove("sharp-flat-offset-5");
    });

    let numberOfFlatKeysPressed = 0

    for (let i = 0; i <= activeNotesArray.length; i++) {
      console.log("test1");
      console.log(numberOfFlatKeysPressed);
      
      if (activeNotesArray[i] == 2 || activeNotesArray[i] == 4 || activeNotesArray[i] == 7 || activeNotesArray[i] == 9 || activeNotesArray[i] == 11 || activeNotesArray[i] == 14 || activeNotesArray[i] == 16 || activeNotesArray[i] == 19 || activeNotesArray[i] == 21 || activeNotesArray[i] == 23 || activeNotesArray[i] == 26 || activeNotesArray[i] == 28 || activeNotesArray[i] == 31 || activeNotesArray[i] == 33 || activeNotesArray[i] == 35) {
        
        numberOfFlatKeysPressed++;
        console.log("test2");
        console.log(numberOfFlatKeysPressed);
      }

      if (numberOfFlatKeysPressed >= 2) {
        console.log("test3");
        console.log(numberOfFlatKeysPressed);
        if (numberOfFlatKeysPressed == 2) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 3) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 4) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 5) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
        }


        else if (numberOfFlatKeysPressed == 6) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 8) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 9) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 10) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-3");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-3");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 11) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-4");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-4");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 12) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-5");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-5");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 14) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-1");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-1");
            }
          }
        }



        else if (numberOfFlatKeysPressed == 15) {
          if (activeNotesArray[i] == 2) {
            if (document.getElementById("c1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 4) {
            if (document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 7) {
            if (document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 9) {
            if (document.getElementById("g1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 11) {
            if (document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a1SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b1NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }



          else if (activeNotesArray[i] == 14) {
            if (document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 16) {
            if (document.getElementById("d2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 19) {
            if (document.getElementById("f2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 21) {
            if (document.getElementById("g2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 23) {
            if (document.getElementById("a2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a2SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b2NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }



          else if (activeNotesArray[i] == 26) {
            if (document.getElementById("c3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("c3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("d3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 28) {
            if (document.getElementById("d3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("d3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("e3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 31) {
            if (document.getElementById("f3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("f3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("g3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 33) {
            if (document.getElementById("g3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("g3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("a3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
          else if (activeNotesArray[i] == 35) {
            if (document.getElementById("a3SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
              document.getElementById("a3SharpNoteSharpSign")?.classList.add("sharp-flat-offset-2");
            }
            else {
              document.getElementById("b3NoteFlatSign")?.classList.add("sharp-flat-offset-2");
            }
          }
        }

      }
      
    }










    // Check active notes array for displaying ledger lines
    let needsLedgerLineBelow4 = activeNotesArray.some(note => ledgerLineBelow4Values.includes(note));
    let needsLedgerLineBelow3 = activeNotesArray.some(note => ledgerLineBelow3Values.includes(note));
    let needsLedgerLineBelow2 = activeNotesArray.some(note => ledgerLineBelow2Values.includes(note));
    let needsLedgerLineBelow1 = activeNotesArray.some(note => ledgerLineBelow1Values.includes(note));
    let needsLedgerLineAbove1 = activeNotesArray.some(note => ledgerLineAbove1Values.includes(note));
    let needsLedgerLineAbove2 = activeNotesArray.some(note => ledgerLineAbove2Values.includes(note));



    // Add or remove classNames for ledger line visibility, if needed
    if (needsLedgerLineBelow4 == true || document.getElementById("d1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
      document.getElementById("ledger-line-below-4")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-below-3")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-below-2")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-below-1")?.classList.add("active-ledger-line-image");
    }
    else if (needsLedgerLineBelow3 == true || document.getElementById("f1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
      document.getElementById("ledger-line-below-4")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-3")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-below-2")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-below-1")?.classList.add("active-ledger-line-image");
    }
    else if (needsLedgerLineBelow2 == true || document.getElementById("a1SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
      document.getElementById("ledger-line-below-4")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-3")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-2")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-below-1")?.classList.add("active-ledger-line-image");
    }
    else if (needsLedgerLineBelow1 == true || document.getElementById("c2SharpNoteWrapper")?.classList.contains("active-note-wrapper")) {
      document.getElementById("ledger-line-below-4")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-3")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-2")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-1")?.classList.add("active-ledger-line-image");
    }
    else {
      document.getElementById("ledger-line-below-4")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-3")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-2")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-below-1")?.classList.remove("active-ledger-line-image");
    }



    if (needsLedgerLineAbove2 == true) {
      document.getElementById("ledger-line-above-2")?.classList.add("active-ledger-line-image");
      document.getElementById("ledger-line-above-1")?.classList.add("active-ledger-line-image");
    } 
    else if (needsLedgerLineAbove1 == true) {
      document.getElementById("ledger-line-above-2")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-above-1")?.classList.add("active-ledger-line-image");
    } 
    else {
      document.getElementById("ledger-line-above-2")?.classList.remove("active-ledger-line-image");
      document.getElementById("ledger-line-above-1")?.classList.remove("active-ledger-line-image");
    }



    // Define root note of chord for later use in chord name display
    let activeRootNote = activeNotesArray[0];



    // Define the distance between the first note on the keyboard and the first note in the active notes array
    let differenceToRoot = activeRootNote - 1;



    // Copy active notes array for use in upcoming transposition
    let transposedNotesArray = Array.from(activeNotesArray);



    // Transpose active array notes into the new array, based on a root note and helf step system
    function transposeChordNotes(note: any, index: any, arr: any) {
      arr[index] = note - differenceToRoot;
    }



    transposedNotesArray.forEach(transposeChordNotes);
    // Log transposed notes array post-transposition (for debugging)
    console.log(transposedNotesArray);



    // Set the default chord form label
    let chordTypeLabel = "None";
    // log the chord label type, for debugging
    console.log(chordTypeLabel);



    // Solve the difference between array values to determine chord type and set appropriate chord form label
    if (transposedNotesArray.length <= 2 || transposedNotesArray.length >= 8) {
      chordTypeLabel = "None";
    }
    else if (transposedNotesArray.length == 3) {
      if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8) {
        chordTypeLabel = " Major Triad";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 8) {
        chordTypeLabel = " Minor Triad";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 9) {
        chordTypeLabel = " Augmented Triad";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 7) {
        chordTypeLabel = " Diminished Triad";
      }
      else if (transposedNotesArray[1] == 3 && transposedNotesArray[2] == 8) {
        chordTypeLabel = " sus2";
      }
      else if (transposedNotesArray[1] == 6 && transposedNotesArray[2] == 8) {
        chordTypeLabel = " sus4";
      }
    }
    else if (transposedNotesArray.length == 4) {
      if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 10) {
        chordTypeLabel = " Major 6th";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 10) {
        chordTypeLabel = " Minor 6th";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 15) {
        chordTypeLabel = " Major Add 9";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 12) {
        chordTypeLabel = " Major 7th";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11) {
        chordTypeLabel = " Minor 7th";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11) {
        chordTypeLabel = " Dominant 7th";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 12) {
        chordTypeLabel = " Minor-Major 7th";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 7 && transposedNotesArray[3] == 11) {
        chordTypeLabel = " Half-Diminished 7th";
      }
      else if (transposedNotesArray[1] == 4 && transposedNotesArray[2] == 7 && transposedNotesArray[3] == 10) {
        chordTypeLabel = " Diminished 7th";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 9 && transposedNotesArray[3] == 11) {
        chordTypeLabel = " Augmented 7th";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 9 && transposedNotesArray[3] == 12) {
        chordTypeLabel = " Augmented Major 7th";
      }
      else if (transposedNotesArray[1] == 3 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11) {
        chordTypeLabel = " Dominant 7th sus2";
      }
      else if (transposedNotesArray[1] == 6 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11) {
        chordTypeLabel = " Dominant 7th sus4";
      }
    }
    else if (transposedNotesArray.length == 5) {
      if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 12 && transposedNotesArray[4] == 15) {
        chordTypeLabel = " Major 7th with 9th Extension";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11 && transposedNotesArray[4] == 15) {
        chordTypeLabel = " Dominant 7th with 9th Extension";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 10 && transposedNotesArray[4] == 15) {
        chordTypeLabel = " 6/9";
      }
    }
    else if (transposedNotesArray.length == 6) {
      if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 12 && transposedNotesArray[4] == 15 && transposedNotesArray[5] == 18) {
        chordTypeLabel = " Major 7th with 9th and 11th Extensions";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11 && transposedNotesArray[4] == 15 && transposedNotesArray[5] == 18) {
        chordTypeLabel = " Dominant 7th with 9th and 11th Extensions";
      }
    }
    else if (transposedNotesArray.length == 7) {
      if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 12 && transposedNotesArray[4] == 15 && transposedNotesArray[5] == 18 && transposedNotesArray[6] == 22) {
        chordTypeLabel = " Major 7th with 9th, 11th, and 13th Extensions";
      }
      else if (transposedNotesArray[1] == 5 && transposedNotesArray[2] == 8 && transposedNotesArray[3] == 11 && transposedNotesArray[4] == 15 && transposedNotesArray[5] == 18 && transposedNotesArray[6] == 22) {
        chordTypeLabel = " Dominant 7th with 9th, 11th, and 13th Extensions";
      }
    }
    // log the new chord label type, for debugging
    console.log(chordTypeLabel);



    // Determine the letter of the root note (using the original active chord notes array)
    var currentChordRootLetter = "None";

    var currentChordRootNote = activeRootNote;

    if (currentChordRootNote === 1 || currentChordRootNote === 13 || currentChordRootNote === 25 || currentChordRootNote === 37) {
      currentChordRootLetter = "C";
    }
    else if (currentChordRootNote === 2 || currentChordRootNote === 14 || currentChordRootNote === 26) {
      currentChordRootLetter = "C# or Db";
    }
    else if (currentChordRootNote === 3 || currentChordRootNote === 15 || currentChordRootNote === 27) {
      currentChordRootLetter = "D";
    }
    else if (currentChordRootNote === 4 || currentChordRootNote === 16 || currentChordRootNote === 28) {
      currentChordRootLetter = "D# or Eb";
    }
    else if (currentChordRootNote === 5 || currentChordRootNote === 17 || currentChordRootNote === 29) {
      currentChordRootLetter = "E";
    }
    else if (currentChordRootNote === 6 || currentChordRootNote === 18 || currentChordRootNote === 30) {
      currentChordRootLetter = "F";
    }
    else if (currentChordRootNote === 7 || currentChordRootNote === 19 || currentChordRootNote === 31) {
      currentChordRootLetter = "F# or Gb";
    }
    else if (currentChordRootNote === 8 || currentChordRootNote === 20 || currentChordRootNote === 32) {
      currentChordRootLetter = "G";
    }
    else if (currentChordRootNote === 9 || currentChordRootNote === 21 || currentChordRootNote === 33) {
      currentChordRootLetter = "G# or Ab";
    }
    else if (currentChordRootNote === 10 || currentChordRootNote === 22 || currentChordRootNote === 34) {
      currentChordRootLetter = "A";
    }
    else if (currentChordRootNote === 11 || currentChordRootNote === 23 || currentChordRootNote === 35) {
      currentChordRootLetter = "A# or Bb";
    }
    else { //currentChordRootNote === 12 || currentChordRootNote === 24 || currentChordRootNote === 36
      currentChordRootLetter = "B";
    }
    // log the current root letter, for debugging 
    console.log(currentChordRootLetter);



    // Combine chord form label and chord root letter
    let combinedChordLabel = currentChordRootLetter + chordTypeLabel;
    // log the combined chord label, for debugging 
    console.log(combinedChordLabel);



    // Set innerHTML with new combined chord label
    if (chordTypeLabel == "None") {
      document.getElementById("chord-label")!.innerHTML = "None - Add or remove notes to build a chord!";
    }
    else if (chordTypeLabel !== "None") {
      if (currentChordRootLetter === "C" || currentChordRootLetter === "D" || currentChordRootLetter === "E" || currentChordRootLetter === "F" || currentChordRootLetter === "G" ||currentChordRootLetter === "A" ||currentChordRootLetter === "B") {
        document.getElementById("chord-label")!.innerHTML = combinedChordLabel;
      }
      else if (currentChordRootLetter === "C# or Db") {
        document.getElementById("chord-label")!.innerHTML = "C" + unicodeSharp + chordTypeLabel + " or D" + unicodeFlat + chordTypeLabel;
      }
      else if (currentChordRootLetter === "D# or Eb") {
        document.getElementById("chord-label")!.innerHTML = "D" + unicodeSharp + chordTypeLabel + " or E" + unicodeFlat + chordTypeLabel;
      }
      else if (currentChordRootLetter === "F# or Gb") {
        document.getElementById("chord-label")!.innerHTML = "F" + unicodeSharp + chordTypeLabel + " or G" + unicodeFlat + chordTypeLabel;
      }
      else if (currentChordRootLetter === "G# or Ab") {
        document.getElementById("chord-label")!.innerHTML = "G" + unicodeSharp + chordTypeLabel + " or A" + unicodeFlat + chordTypeLabel;
      }
      else if (currentChordRootLetter === "A# or Bb") {
        document.getElementById("chord-label")!.innerHTML = "A" + unicodeSharp + chordTypeLabel + " or B" + unicodeFlat + chordTypeLabel;
      }
    }



      // Determine how to check how a chord label should mark as sharp or flat? For example, choosing between C#7 and Db7
        // For now, we'll set a manner in which we can display both label forms
  }
  

};  // End of on-click function for piano keys



function App() {

  return (
    <>

      
      
      <section id="music-staff-wrapper">
        <div className="music-staff-container">
          <img src={trebleClefImage} className="treble-clef-image"></img>
          <img src={musicStaffImage} className="music-staff-image"></img>
          <img src={ledgerLineImage} className="ledger-line-image" id="ledger-line-below-1"></img>
          <img src={ledgerLineImage} className="ledger-line-image" id="ledger-line-below-2"></img>
          <img src={ledgerLineImage} className="ledger-line-image" id="ledger-line-below-3"></img>
          <img src={ledgerLineImage} className="ledger-line-image" id="ledger-line-below-4"></img>
          <img src={ledgerLineImage} className="ledger-line-image" id="ledger-line-above-1"></img>
          <img src={ledgerLineImage} className="ledger-line-image" id="ledger-line-above-2"></img>


          <div className="note-wrapper" id="c1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c1Note"></img>
          </div>
          
          <div className="note-wrapper" id="c1SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c1SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="c1SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="c1SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="d1FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d1FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="d1FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="d1NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="d1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d1Note"></img>
          </div>

          <div className="note-wrapper" id="d1SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d1SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="d1SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="d1SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="e1FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="e1FlatNote"></img>
          
          </div>
          <div className="sharp-or-flat-wrapper" id="e1FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="e1NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="e1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="e1Note"></img>
          </div>

          <div className="note-wrapper" id="f1FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="f1FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="f1FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="f1NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="f1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="f1Note"></img>
          </div>

          <div className="note-wrapper" id="f1SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="f1SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="f1SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="f1SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="g1FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="g1FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="g1FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="g1NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="g1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="g1Note"></img>
          </div>

          <div className="note-wrapper" id="g1SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="g1SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="g1SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="g1SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="a1FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="a1FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="a1FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="a1NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="a1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="a1Note"></img>
          </div>

          <div className="note-wrapper" id="a1SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="a1SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="a1SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="a1SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="b1FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="b1FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="b1FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="b1NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="b1NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="b1Note"></img>
          </div>






          <div className="note-wrapper" id="c2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c2Note"></img>
          </div>
          
          <div className="note-wrapper" id="c2SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c2SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="c2SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="c2SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="d2FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d2FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="d2FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="d2NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="d2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d2Note"></img>
          </div>

          <div className="note-wrapper" id="d2SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d2SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="d2SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="d2SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="e2FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="e2FlatNote"></img>
          
          </div>
          <div className="sharp-or-flat-wrapper" id="e2FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="e2NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="e2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="e2Note"></img>
          </div>

          <div className="note-wrapper" id="f2FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="f2FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="f2FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="f2NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="f2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="f2Note"></img>
          </div>

          <div className="note-wrapper" id="f2SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="f2SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="f2SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="f2SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="g2FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="g2FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="g2FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="g2NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="g2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="g2Note"></img>
          </div>

          <div className="note-wrapper" id="g2SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="g2SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="g2SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="g2SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="a2FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="a2FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="a2FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="a2NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="a2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="a2Note"></img>
          </div>

          <div className="note-wrapper" id="a2SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="a2SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="a2SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="a2SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="b2FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="b2FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="b2FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="b2NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="b2NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="b2Note"></img>
          </div>

          





          <div className="note-wrapper" id="c3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c3Note"></img>
          </div>
          
          <div className="note-wrapper" id="c3SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c3SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="c3SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="c3SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="d3FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d3FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="d3FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="d3NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="d3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d3Note"></img>
          </div>

          <div className="note-wrapper" id="d3SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="d3SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="d3SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="d3SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="e3FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="e3FlatNote"></img>
          
          </div>
          <div className="sharp-or-flat-wrapper" id="e3FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="e3NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="e3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="e3Note"></img>
          </div>

          <div className="note-wrapper" id="f3FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="f3FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="f3FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="f3NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="f3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="f3Note"></img>
          </div>

          <div className="note-wrapper" id="f3SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="f3SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="f3SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="f3SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="g3FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="g3FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="g3FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="g3NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="g3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="g3Note"></img>
          </div>

          <div className="note-wrapper" id="g3SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="g3SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="g3SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="g3SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="a3FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="a3FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="a3FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="a3NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="a3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="a3Note"></img>
          </div>

          <div className="note-wrapper" id="a3SharpNoteWrapper">
            <img src={wholeNoteImage} className="note-image note-offset" id="a3SharpNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="a3SharpSignWrapper">
            <img src={sharpSignImage} className="sharp-image sharp-or-flat-sign" id="a3SharpNoteSharpSign"></img>
          </div>

          <div className="note-wrapper" id="b3FlatNoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="b3FlatNote"></img>
          </div>
          <div className="sharp-or-flat-wrapper" id="b3FlatSignWrapper">
            <img src={flatSignImage} className="flat-image sharp-or-flat-sign" id="b3NoteFlatSign"></img>
          </div>

          <div className="note-wrapper" id="b3NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="b3Note"></img>
          </div>





          <div className="note-wrapper" id="c4NoteWrapper">
            <img src={wholeNoteImage} className="note-image" id="c4Note"></img>
          </div>



          
          
        </div>
      </section>

      <section id="chord-label-wrapper">

        <div>
          <span id="chord-label-prefix">Current chord: </span><span id="chord-label"> None - Add or remove notes to build a chord!</span>
        </div>
        
      </section>

      <section id="piano-wrapper">
        <div className="piano-container">
          <img src={cKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="c1Key" data-id="c1Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="cSharp1Key" />
          <img src={dKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="d1Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="dSharp1Key" />
          <img src={eKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="e1Key" />
          <img src={fKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="f1Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="fSharp1Key" />
          <img src={gKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="g1Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="gSharp1Key" />
          <img src={aKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="a1Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="aSharp1Key" />
          <img src={bKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="b1Key" />

          <img src={cKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="c2Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="cSharp2Key" />
          <img src={dKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="d2Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="dSharp2Key" />
          <img src={eKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="e2Key" />
          <img src={fKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="f2Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="fSharp2Key" />
          <img src={gKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="g2Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="gSharp2Key" />
          <img src={aKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="a2Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key" onClick={handleClick} id="aSharp2Key" />
          <img src={bKeyImage} alt="" className="piano-key natural-key" onClick={handleClick} id="b2Key" />

          <img src={cKeyFullImage} alt="" className="piano-key natural-key" onClick={handleClick} id="c3Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key third-octave" onClick={handleClick} id="cSharp3Key" />
          <img src={dKeyImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="d3Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key third-octave" onClick={handleClick} id="dSharp3Key" />
          <img src={eKeyImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="e3Key" />
          <img src={fKeyImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="f3Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key third-octave" onClick={handleClick} id="fSharp3Key" />
          <img src={gKeyImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="g3Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key third-octave" onClick={handleClick} id="gSharp3Key" />
          <img src={aKeyImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="a3Key" />
          <img src={sharpKeyImage} alt="" className="piano-key sharp-key third-octave" onClick={handleClick} id="aSharp3Key" />
          <img src={bKeyImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="b3Key" />

          <img src={cKeyFullImage} alt="" className="piano-key natural-key third-octave" onClick={handleClick} id="c4Key" />
          
        </div>
          
      </section>

      
      <ModalToggle />
    
      <ScreenWidthChecker />

    </>
  )
}

export default App