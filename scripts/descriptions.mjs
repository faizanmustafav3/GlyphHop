// Keyed by the studio's permanent icon IDs. Related icons are ordered by relevance.
export const descriptions = {
  projects: {
    motion: 'The front of the folder tilts open, revealing the back tab.',
    usage: 'Use it beside a project name in a file browser. Keep the folder name visible so people can tell which project they’re opening.',
    related: ['archive', 'upload', 'artifacts']
  },
  artifacts: {
    motion: 'The top sheet floats up while the two layers below it stay put.',
    usage: 'Pair it with a Layers button in a drawing app or map. A little space above the stack lets the top sheet lift without touching the toolbar edge.',
    related: ['duplicate', 'customize', 'projects']
  },
  scheduled: {
    motion: 'The minute hand makes a full turn and a little more as the hour hand advances.',
    usage: 'Try it on a Schedule button or beside the time of a future event. Keep the actual time in text since the hands follow a fixed animation.',
    related: ['wait', 'refresh', 'sun']
  },
  customize: {
    motion: 'Two knobs slide to the right along parallel tracks.',
    usage: 'Try it beside Filters in a search toolbar. Put the active filter count in the label so it stays visible when the knobs return to rest.',
    related: ['search', 'artifacts', 'equalizer']
  },
  bucket: {
    motion: 'The bucket handle swings back as the plus sign turns a quarter turn.',
    usage: 'Use it for adding items to a collection. Pair it with the collection name when a screen has several places to save an item.',
    related: ['bookmark', 'projects', 'archive']
  },
  cow: {
    motion: 'Clover bobs her head, twitches both ears and keeps chewing while you hover.',
    usage: 'Give Clover a little room on a welcome screen or farm dashboard. At 48 px and above, you can see the ears and muzzle move independently.',
    related: ['sun', 'moon', 'bucket']
  },
  sun: {
    motion: 'Eight rays spin around the sun as its center grows slightly.',
    usage: 'Use this on a light mode switch. Label the action “Switch to light mode” and pair it with the moon when the theme changes.',
    related: ['moon', 'scheduled', 'cow']
  },
  moon: {
    motion: 'The crescent tips back and two stars brighten and grow beside it.',
    usage: 'Try this on a dark mode switch. Inherit the button’s text color so the crescent stays visible when the background changes.',
    related: ['sun', 'scheduled', 'cow']
  },
  wait: {
    motion: 'Sand leaves the upper chamber, streams through the neck and gathers at the bottom.',
    usage: 'Pair it with a short status such as “Waiting for approval”. The sand runs on a fixed timer, so show real progress separately.',
    related: ['scheduled', 'refresh', 'download']
  },
  download: {
    motion: 'The arrow lifts briefly, then drops toward the download tray.',
    usage: 'Use it beside a file link such as “Download PDF · 2 MB”. Keep the format and size in the label so visitors know what they’ll receive.',
    related: ['upload', 'archive', 'projects']
  },
  upload: {
    motion: 'The arrow rises away from the tray while its base stays still.',
    usage: 'Place it on a file picker or drop zone. List accepted formats alongside it and use a separate progress bar once the upload starts.',
    related: ['download', 'projects', 'camera']
  },
  duplicate: {
    motion: 'Two overlapping sheets slide apart along a diagonal.',
    usage: 'Try it on a Duplicate layer action. For a clipboard button, show a “Copied” message only after the copy succeeds.',
    related: ['artifacts', 'projects', 'bookmark']
  },
  trash: {
    motion: 'The lid tilts up while the bin stays anchored to the baseline.',
    usage: 'Pair it with a specific label like “Delete draft”. Keep the lifting lid as a preview and leave deletion to the button press.',
    related: ['archive', 'projects', 'duplicate']
  },
  bookmark: {
    motion: 'The ribbon lifts and fills with a light tint of the stroke color.',
    usage: 'Try it on a Save article button. Keep saved items visibly marked after the pointer leaves and expose that state on the button.',
    related: ['archive', 'bucket', 'external-link']
  },
  archive: {
    motion: 'The lid slides down to close the archive box.',
    usage: 'Add it to an inbox toolbar with an Archive label. Pair it with a separate trash action when people can either keep or delete a message.',
    related: ['projects', 'trash', 'bookmark']
  },
  search: {
    motion: 'The magnifying glass expands around its center while the handle stays still.',
    usage: 'Place it on the button that submits a search. Give an icon-only button a name such as “Search the library” and label the input separately.',
    related: ['customize', 'menu', 'compass']
  },
  menu: {
    motion: 'Three hamburger lines turn into a close symbol as the middle line fades away.',
    usage: 'For a persistent mobile menu, tie the open shape to the button’s aria-expanded state. The exported hover effect returns to three lines when the pointer leaves.',
    related: ['search', 'customize', 'external-link']
  },
  refresh: {
    motion: 'Two curved arrows spin together through one full turn.',
    usage: 'Try it on a Reload results or Retry button. Announce when the data arrives separately, since the spin has its own duration.',
    related: ['wait', 'scheduled', 'download']
  },
  'external-link': {
    motion: 'The arrow slips up and to the right through the open corner of the frame.',
    usage: 'Place it after a link to another site. If the link opens a new tab, mention that behavior in the link text as well.',
    related: ['bookmark', 'download', 'compass']
  },
  compass: {
    motion: 'The diagonal needle swings upright and settles inside a fixed compass ring.',
    usage: 'Try it beside Explore in a travel app or on a map’s Reset bearing button. Leave the actual map orientation to your map controls.',
    related: ['map-pin', 'search', 'artifacts']
  },
  'map-pin': {
    motion: 'The marker rises, lands on its baseline and bounces once.',
    usage: 'Use it for a Show on map link beside an address. With several locations, include the place name in each link.',
    related: ['compass', 'search', 'external-link']
  },
  play: {
    motion: 'The solid triangle grows and nudges forward inside its circular frame.',
    usage: 'Try it on a video thumbnail or a playlist row. Give each play button the track or video title and switch to a pause control during playback.',
    related: ['skip-forward', 'volume', 'equalizer']
  },
  'skip-forward': {
    motion: 'The triangle darts toward the end bar and springs back.',
    usage: 'Place it beside Play in an audio player. Label it “Next track” or “Next chapter” to distinguish skipping from fast forward.',
    related: ['play', 'equalizer', 'volume']
  },
  volume: {
    motion: 'Two sound waves ripple out from the speaker in a repeating sequence.',
    usage: 'Try this beside a volume slider. For a mute toggle, add a distinct muted state that stays visible when the sound is off.',
    related: ['equalizer', 'microphone', 'play']
  },
  equalizer: {
    motion: 'Five vertical bars rise and fall in a staggered loop.',
    usage: 'Use it beside a track title or on an audio settings button. The bars follow a CSS rhythm, so present actual sound levels separately if needed.',
    related: ['volume', 'play', 'microphone']
  },
  camera: {
    motion: 'The lens contracts to a dot and springs back like a camera shutter.',
    usage: 'Try this on a Take photo button in a profile editor. Pair it with Upload if people can also choose an existing photo.',
    related: ['upload', 'microphone', 'play']
  },
  microphone: {
    motion: 'Color pulses inside the microphone capsule while the stand stays still.',
    usage: 'Use it on a voice input button. Show a persistent recording label and a stop control whenever the microphone is active.',
    related: ['volume', 'equalizer', 'camera']
  }
};
