# Cat Design System

Cat Design System is an experimental web project that turns a single image into a complete AI-assisted visual experience, combining generated imagery, motion, reference-driven UI exploration, and a coded landing page.

## Overview

This repository documents a workflow where one image became the starting point for an entire website direction:

1. A single photo was used as the base input.
2. Google Whiskey generated two images from that photo: the opening frame and the ending frame.
3. Google Flow with the Veo 3.1 model turned those frames into an 8-second video.
4. Site references were researched until the right visual direction was found.
5. Gemini 3 Pro through Google Antigravity was used to extract the design system from that reference.
6. Gemini was then used again to build the final website around the animation.

## What This Repo Contains

- A design-system-style showcase page
- Visual tokens inspired by a cinematic dark editorial aesthetic
- Components, typography, and motion references extracted from a chosen website direction
- A built website that integrates AI-generated animation into the final experience

## Creative Stack

- Google Whiskey for image generation
- Google Flow + Veo 3.1 for video generation
- Gemini 3 Pro via Google Antigravity for design system extraction
- Gemini for website implementation
- HTML, CSS, JavaScript, GSAP, and Three.js for the front-end experience

## Project Goal

The goal of this project is to explore how far AI-driven development can go when the process starts with a single image and expands into motion, interface language, and a finished web experience.

## Structure

`index.html` contains the main design system showcase.

`site/` contains the website-ready output and deployable assets.

`assets/` and `templates/` contain supporting files and source references used during development.
