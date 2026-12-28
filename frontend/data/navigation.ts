
export interface MenuItem {
  label: string;
  href: string;
}

export interface NavigationMenu {
  label: string;
  items: MenuItem[];
}

export const navigationMenus: NavigationMenu[] = [
  {
    label: "Research",
    items: [
      { label: "1X1 Plateform", href: "/technologies/tms" },
      { label: "REMOTE", href: "/technologies/neuronavigation" },
      { label: "GALVANIC VESTIBULAR", href: "/technologies/eeg" },
      { label: "fNIRS", href: "/technologies/fnirs" },
      { label: "tDCS", href: "/technologies/tdcs" },
      { label: "tFUS", href: "/technologies/tfus" },
      {
        label: "Multimodal Solutions",
        href: "/research-systems/multimodal-solutions",
      },
    ],
  },
  {
    label: "Clinical",
    items: [
      { label: "Depression Systems", href: "/clinical-systems/depression" },
      { label: "Pain Management", href: "/clinical-systems/pain-management" },
      { label: "Clinical Stimulation", href: "/clinical-systems/stimulation" },
    ],
  },
  {
    label: "Newsroom",
    items: [
      { label: "Latest News", href: "/newsroom" },
      { label: "Events", href: "/newsroom/events" },
      { label: "Webinars", href: "/newsroom/webinars" },
    ],
  },
  

];
