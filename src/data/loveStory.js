import holdingHandsImg from '../assets/photos/holding-hands.jpeg';
import hisPortraitImg from '../assets/photos/his-portrait.jpeg';
import coupleSelfieImg from '../assets/photos/couple-selfie.jpeg';
import bikeRideImg from '../assets/photos/bike-ride.jpeg';

export const PHOTOS = {
  holdingHands: {
    src: holdingHandsImg,
    alt: 'Our hands holding each other warmly',
    position: '50% 45%',
    width: 900,
    height: 1600,
  },
  hisPortrait: {
    src: hisPortraitImg,
    alt: 'A quiet golden-hour portrait of my husband',
    position: '55% 20%',
    width: 576,
    height: 1280,
  },
  coupleSelfie: {
    src: coupleSelfieImg,
    alt: 'Our couple selfie smiling together under the sky',
    position: '50% 28%',
    width: 905,
    height: 1600,
  },
  bikeRide: {
    src: bikeRideImg,
    alt: 'Our bike ride memory reflected in the side mirror',
    position: '48% 78%',
    width: 1080,
    height: 1437,
  },
};

export const LOVE_STORY_CHAPTERS = [
  {
    id: 'chapter-hands',
    numeral: 'I',
    eyebrow: 'Chapter One · Quiet Promise',
    title: 'Holding Hands',
    caption: 'Your hand is my favourite place to be.',
    subnote: 'In every crowd, in every quiet evening, right here feels like home.',
    photo: PHOTOS.holdingHands,
    layout: 'hands',
  },
  {
    id: 'chapter-portrait',
    numeral: 'II',
    eyebrow: 'Chapter Two · Golden Light',
    title: 'Just You',
    caption: 'My favourite person, my forever happiness.',
    subnote: 'The quiet strength, the kind heart, the smile that softens my entire world.',
    photo: PHOTOS.hisPortrait,
    layout: 'portrait',
  },
  {
    id: 'chapter-couple',
    numeral: 'III',
    eyebrow: 'Chapter Three · Heart Of Our Story',
    title: 'You & Me',
    caption: 'Two hearts, countless memories, one beautiful journey.',
    subnote: 'Every frame with you carries the warmth of a thousand unspoken promises.',
    photo: PHOTOS.coupleSelfie,
    layout: 'couple',
  },
  {
    id: 'chapter-ride',
    numeral: 'IV',
    eyebrow: 'Chapter Four · Open Roads',
    title: 'Our Ride Together',
    caption: "Every journey is special when I'm with you.",
    subnote: 'Even the simplest highway turns unforgettable when I see us side by side in the mirror.',
    photo: PHOTOS.bikeRide,
    layout: 'ride',
  },
];

export const BIRTHDAY_MESSAGE_PARAGRAPHS = [
  'Today is all about you.',
  "I don't need a thousand reasons to smile.\nHaving you in my life is already my biggest happiness.",
  'Thank you for every smile, every little moment, every memory and every beautiful journey we share.',
  'You make ordinary days feel special.',
  'No matter where life takes us, I want to keep making beautiful memories with you.',
  'May your life be filled with happiness, success, good health and everything your heart wishes for.',
  'I love you more than words can explain.',
  'Happy Birthday, My Everything!',
];

export const LOVE_LETTER = {
  salutation: 'My Dearest Husband,',
  lines: [
    'Happy Birthday to the man who turned my life into my favourite story.',
    'Thank you for holding my hand through everything, for laughing with me on ordinary days, and for loving me in the gentlest, truest way.',
    'Every small memory we keep — every ride, every glance, every quiet minute beside you — means more to me than words could ever hold.',
    'I promise to stay by your side, to celebrate every dream you chase, and to keep falling in love with you in every season ahead.',
    'You are my peace, my joy, and my forever home.',
  ],
  closing: 'Always & forever yours,',
  signature: 'With all my love ❤️',
};
