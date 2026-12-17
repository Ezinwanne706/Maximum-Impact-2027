export type LngLat = [number, number];

export interface Speaker {
  slug: string;
  topic: string;
  name: string;
  bio: string;
  photo?: string;
}

// One config file: edit links, dates, speakers here.
// Coordinates are [longitude, latitude].
export const CONFIG = {
  MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? "",
  START: {
    name: "Jibowu",
    coords: [3.367470454186699, 6.519596125842152] as LngLat,
  },
  END: {
    name: "Lagos Presbyterian Church, Yaba",
    coords: [3.370415710009018, 6.513232125702947] as LngLat,
  },
  REGISTER: "https://forms.gle/LwehMirKcLZtmoDq5",
  EMAIL: "yabapypan@gmail.com",
  EVENT_DATE: "2027-07-03T00:00:00+01:00",
  DATE_TEXT: "Saturday, 3rd July 2027",
  VENUE: "Lagos Presbyterian Church, Yaba",
  ADDRESS: "Lagos Presbyterian Church, Yaba, Lagos, Nigeria",
  VENUE_PHOTO: "/venue.jpg",
  ARTWORK: "/audacity.jpg",
  SPEAKERS: [
    {
      slug: "career",
      topic: "Career",
      name: "To be announced",
      bio: "Biography coming soon.",
    },
    {
      slug: "leadership",
      topic: "Leadership",
      name: "To be announced",
      bio: "Biography coming soon.",
    },
    {
      slug: "entrepreneurship",
      topic: "Entrepreneurship",
      name: "To be announced",
      bio: "Biography coming soon.",
    },
    {
      slug: "speaker-four",
      topic: "Speaker",
      name: "To be announced",
      bio: "Biography coming soon.",
    },
  ] as Speaker[],
};
