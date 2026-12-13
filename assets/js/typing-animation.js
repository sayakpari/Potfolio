/*
 * Hero typing animation: types each title letter by letter, then moves on to the next one.
 *
 * Load this file BEFORE main.js. main.js starts the Owl carousel, which copies the hero
 * slide; running first means we grab the real #typing-animation element, not a copy.
 */
(function () {
  'use strict';

  // Run only once, even if the hero carousel copies the slide.
  if (window.typingStarted) {
    return;
  }

  var typingAnimationElement = document.getElementById('typing-animation');
  if (!typingAnimationElement) {
    return;
  }
  window.typingStarted = true;

  // Titles shown one after another.
  var typingTexts = [
    'Software Developer',
    'Full-Stack Web Developer',
    'MERN Stack Developer',
    'Exploring AI & LLM Applications'
  ];

  var LETTER_DELAY_MS = 200; // Increase to slow down the typing.

  function playTypingAnimation(text) {
    // Add one character at a time.
    for (let i = 0; i < text.length; i++) {
      setTimeout(function () {
        typingAnimationElement.textContent += text[i];
      }, i * LETTER_DELAY_MS);
    }

    // When the text is complete, clear it and start the next title.
    setTimeout(function () {
      typingAnimationElement.textContent = '';
      playTypingAnimation(typingTexts[(typingTexts.indexOf(text) + 1) % typingTexts.length]);
    }, text.length * LETTER_DELAY_MS);
  }

  playTypingAnimation(typingTexts[0]);
})();
