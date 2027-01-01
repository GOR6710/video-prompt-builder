/*
 * examples.js — 5 original Seedance prompt examples for Candidate A.
 * Frozen by 创作者 on 2027-01-01. All prompt text below is original,
 * written for this page; no third-party prompts were copied.
 *
 * Field contract for the 10 form fields (all values are plain strings):
 *   subject   — who/what is on screen, with one or two visible details
 *   scene     — location, time of day, weather
 *   action    — what happens in the shot
 *   camera    — shot size, angle, movement in plain words
 *   lighting  — light direction / mood
 *   style     — genre or look
 *   duration  — whole seconds as a string, e.g. "10" (official range 4–30 or auto)
 *   audio     — free text; the official 2.6 prompt rules use () for music,
 *               <> for sound effects, {} for dialogue; "" = omit
 *   reference — free text; @Image 1 / @Video 1 / @Audio 1 in upload order; "" = omit
 *   language  — English language name, or "" when there is no dialogue
 *
 * Use cases are fixed by ACCEPTANCE.md: product-ad / short-drama /
 * music-video / landscape / talking-head.
 */
window.PROMPT_BUILDER_EXAMPLES = [
  {
    id: "product-ad",
    title: "Product ad — serum bottle at sunrise",
    useCase: "product-ad",
    fields: {
      subject:
        "a frosted amber glass serum bottle with a matte black dropper cap and a cream label reading AURA",
      scene:
        "a wet dark basalt ledge above calm seawater at sunrise",
      action:
        "a single golden drop falls from the dropper into the bottle, then the bottle turns slowly on the ledge",
      camera:
        "close-up, slow push-in, eye level",
      lighting:
        "golden-hour side light with a soft white bounce",
      style:
        "high-end commercial product photography",
      duration: "10",
      audio:
        "Natural ocean ambience and one soft glass clink. No dialogue, no music, no BGM, no subtitles.",
      reference:
        "@Image 1 = the serum bottle's shape, amber glass and label text; use it as the appearance reference only.",
      language: ""
    }
  },
  {
    id: "short-drama",
    title: "Short drama — the paper bag",
    useCase: "short-drama",
    fields: {
      subject:
        "<Jon>, a man in his forties wearing a wet rain jacket, and <Mara>, a tired night-shift nurse in a teal coat",
      scene:
        "the entrance of a small hospital at night, under one fluorescent tube in falling rain",
      action:
        "<Jon> holds out a crumpled paper bag; <Mara> pauses with her hand on the door, looks at the bag, then at him",
      camera:
        "medium two-shot, locked-off, then slow push-in on <Mara>, eye level",
      lighting:
        "cold fluorescent overhead light and warm light spilling from the hospital lobby",
      style:
        "realistic short drama, 35 mm film look, shallow depth of field",
      duration: "12",
      audio:
        "Dialogue: <Jon> says in a low, tired voice: {You forgot your dinner again.} <Mara> replies quietly: {I told you not to wait.} Sound effects: <rain on the awning> and <a low fluorescent hum>. No music, no BGM, no subtitles.",
      reference: "",
      language: "English"
    }
  },
  {
    id: "music-video",
    title: "Music video — neon garage dance",
    useCase: "music-video",
    fields: {
      subject:
        "a solo dancer in an emerald satin jacket",
      scene:
        "a rain-slicked empty parking garage lit by magenta and cyan neon",
      action:
        "performs a sharp contemporary routine, hitting each accent and turning through the beat",
      camera:
        "medium-wide shot, slow orbit into a quick push-in, eye level",
      lighting:
        "high-contrast neon practicals with wet reflections on the concrete",
      style:
        "music video, anamorphic lens, crisp contrast",
      duration: "15",
      audio:
        "Music: (upbeat 118 BPM electronic track with a deep bass pulse and a snare roll into the drop). Sound effects: <rain drips> and <shoe splashes on wet concrete>. No dialogue, no subtitles.",
      reference: "",
      language: ""
    }
  },
  {
    id: "landscape",
    title: "Landscape — pagoda above the clouds",
    useCase: "landscape",
    fields: {
      subject:
        "a lone ancient stone pagoda on a mountain ridge",
      scene:
        "above a sea of clouds at blue hour",
      action:
        "clouds spill over the ridge while a flock of birds crosses the frame; a warm lantern glows in the pagoda window",
      camera:
        "wide aerial establishing shot, slow pull-out, high angle",
      lighting:
        "blue-hour ambient light with a small warm lantern glow",
      style:
        "cinematic nature documentary",
      duration: "8",
      audio:
        "Soft wind and distant birds. No dialogue, no music, no BGM, no subtitles.",
      reference: "",
      language: ""
    }
  },
  {
    id: "talking-head",
    title: "Talking head — creator intro",
    useCase: "talking-head",
    fields: {
      subject:
        "Maya, a 30-something product designer in a mustard turtleneck, speaking to camera",
      scene:
        "a small home studio at night with a warm desk lamp, a softly blurred bookshelf and a window showing city lights",
      action:
        "Maya looks into the lens and delivers one short piece to camera, then smiles and leans back",
      camera:
        "medium close-up, locked-off, eye level",
      lighting:
        "soft key light from the left, a warm practical lamp and a gentle fill",
      style:
        "UGC creator video, clean and natural, shallow depth of field",
      duration: "15",
      audio:
        "Dialogue: Maya says in a warm, conversational American English voice: {I rewrote this prompt five times. This is the version I kept.} Room tone only. No music, no BGM, no subtitles.",
      reference: "",
      language: "English"
    }
  }
];
