/* ==========================================================================
   SITE SETTINGS  —  edit this file to change global info
   ========================================================================== */
window.SITE_DATA = {
  name: "SDA Track & Field Leadership",
  tagline: "Building a stronger track community — on the track and far beyond it.",

  // >>> REPLACE with your real donation link (GoFundMe, PayPal, school store, etc.)
  donateUrl: "https://example.com/replace-with-your-donation-link",

  // >>> REPLACE with your team's contact email
  contactEmail: "leadership@example.com",

  // Leave a URL as "" to hide that social icon/link. Fill in to show it.
  social: [
    { label: "Instagram", url: "" },
    { label: "X / Twitter", url: "" },
    { label: "YouTube", url: "" }
  ],

  // Main navigation (order = display order)
  nav: [
    { label: "Home", href: "index.html", page: "home" },
    { label: "Leadership", href: "leadership.html", page: "leadership" },
    { label: "Events", href: "events.html", page: "events" },
    { label: "FAQ", href: "faq.html", page: "faq" },
    { label: "Donate & Support", href: "donate.html", page: "donate" }
  ],

  // The four mission pillars shown on the home page
  mission: [
    { title: "Support", text: "Supporting athletes through every step of their track journey." },
    { title: "Confidence", text: "Building confidence, connection, and culture." },
    { title: "Impact", text: "Leading through community outreach and meaningful impact." },
    { title: "Community", text: "Creating a track community that goes beyond the track." }
  ],

  // Scrolling banner words under the hero
  marquee: ["Leadership", "Community", "Excellence", "Inclusion", "School Spirit", "Beyond the Track"]
};
/* ==========================================================================
   EVENTS  —  add, remove, or edit events here
   --------------------------------------------------------------------------
   date:        "YYYY-MM-DD"  (e.g. "2027-03-20")  or null if not decided yet
   time:        text, e.g. "3:30 PM – 6:00 PM"  (blank shows "Time TBD")
   location:    text (blank shows "Location TBD")
   category:    "Track Meet" | "Team Event" | "Leadership" | "Outreach" | "Fundraiser"
   featured:    true on ONE event to make it the big feature at the top
   image:       path to a photo in /images  (e.g. "images/my-photo.jpg")
   linkUrl:     optional registration / info link ("" hides the button)
   placeholder: true shows a "Placeholder" label. Set to false once info is real.
   ========================================================================== */
window.EVENTS_DATA = [
  {
    title: "Season Opener Meet",
    category: "Track Meet",
    featured: true,
    date: null,
    time: "",
    location: "",
    description: "PLACEHOLDER — Replace with details about your first meet of the season: who is competing, where to watch, and how leadership will support athletes on the day.",
    image: "images/photo-1.svg",
    imageAlt: "Placeholder photo for the season opener meet",
    linkUrl: "",
    linkLabel: "More info",
    placeholder: true
  },
  {
    title: "Leadership Team Kickoff",
    category: "Leadership",
    featured: false,
    date: null,
    time: "",
    location: "",
    description: "PLACEHOLDER — Goal-setting and planning session for the leadership team and the season ahead.",
    image: "images/photo-2.svg",
    imageAlt: "Placeholder photo for leadership kickoff",
    linkUrl: "",
    linkLabel: "More info",
    placeholder: true
  },
  {
    title: "Team Bonding Night",
    category: "Team Event",
    featured: false,
    date: null,
    time: "",
    location: "",
    description: "PLACEHOLDER — A relaxed night for athletes of every event group to connect, eat together, and build team culture.",
    image: "images/photo-3.svg",
    imageAlt: "Placeholder photo for team bonding night",
    linkUrl: "",
    linkLabel: "More info",
    placeholder: true
  },
  {
    title: "Community Outreach Day",
    category: "Outreach",
    featured: false,
    date: null,
    time: "",
    location: "",
    description: "PLACEHOLDER — Describe the service project, who it helps, and how athletes and families can sign up to volunteer.",
    image: "images/photo-4.svg",
    imageAlt: "Placeholder photo for community outreach day",
    linkUrl: "",
    linkLabel: "Sign up",
    placeholder: true
  },
  {
    title: "Team Fundraiser",
    category: "Fundraiser",
    featured: false,
    date: null,
    time: "",
    location: "",
    description: "PLACEHOLDER — Explain what you are raising money for and how people can take part.",
    image: "images/photo-2.svg",
    imageAlt: "Placeholder photo for team fundraiser",
    linkUrl: "",
    linkLabel: "Learn more",
    placeholder: true
  },
  {
    title: "Mid-Season Invitational",
    category: "Track Meet",
    featured: false,
    date: null,
    time: "",
    location: "",
    description: "PLACEHOLDER — Add the meet name, host school, and event schedule once they are confirmed by the coaching staff.",
    image: "images/photo-3.svg",
    imageAlt: "Placeholder photo for mid-season meet",
    linkUrl: "",
    linkLabel: "Meet info",
    placeholder: true
  }
];
/* ==========================================================================
   MEET HIGHLIGHTS (home page)  —  recent meets, achievements, team moments
   tag: any short label, e.g. "Meet", "Achievement", "Team Moment", "Community"
   ========================================================================== */
window.HIGHLIGHTS_DATA = [
  {
    tag: "Meet Recap",
    title: "Meet Highlight Headline",
    text: "PLACEHOLDER — Summarize a recent meet: standout performances, personal records, and team results.",
    image: "images/photo-1.svg",
    imageAlt: "Placeholder photo for a meet recap"
  },
  {
    tag: "Achievement",
    title: "Athlete Achievement Headline",
    text: "PLACEHOLDER — Celebrate a record, a qualification, or a big milestone for an athlete or relay team.",
    image: "images/photo-2.svg",
    imageAlt: "Placeholder photo for an achievement"
  },
  {
    tag: "Team Moment",
    title: "Team Moment Headline",
    text: "PLACEHOLDER — Share a moment that shows your team culture: a send-off, a cheer tunnel, a team dinner.",
    image: "images/photo-3.svg",
    imageAlt: "Placeholder photo for a team moment"
  },
  {
    tag: "Community",
    title: "Community Impact Headline",
    text: "PLACEHOLDER — Tell the story of an outreach project and the difference it made.",
    image: "images/photo-4.svg",
    imageAlt: "Placeholder photo for community outreach"
  }
];
/* ==========================================================================
   LEADERSHIP TEAM  —  one block per person. Copy a block to add someone,
   delete a block to remove someone. The grid updates automatically.
   --------------------------------------------------------------------------
   photo: path to the person's photo, e.g. "images/team/jordan.jpg"
          (portrait, roughly 4:5 works best). Leave the placeholder until ready.
   ========================================================================== */
window.TEAM_DATA = [
  { name: "Leader Name 01", grade: "Grade 12", role: "Team Captain",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 02", grade: "Grade 12", role: "Vice Captain",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 03", grade: "Grade 12", role: "Athlete Support Lead",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 04", grade: "Grade 11", role: "Community Outreach Lead",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 05", grade: "Grade 12", role: "Events Coordinator",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 06", grade: "Grade 12", role: "Team Culture Lead",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 07", grade: "Grade 11", role: "Media & Communications",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" },
  { name: "Leader Name 08", grade: "Grade 12", role: "Fundraising Lead",
    bio: "PLACEHOLDER — Write 1–2 sentences about this leader, their events, and what they love about the team.",
    photo: "images/portrait.svg" }
];
/* ==========================================================================
   FAQ  —  edit questions and answers here
   confirm: true  → shows a "Team to confirm" label. Set to false once verified.
   ========================================================================== */
window.FAQ_DATA = [
  {
    q: "What is SDA Track & Field Leadership?",
    a: "We are a team of upperclassmen united by a passion for track and field and a desire to build a stronger team community. We support athletes, build confidence and culture, and lead community outreach.",
    confirm: false
  },
  {
    q: "Who can join the leadership team?",
    a: "Upperclassmen who care about the team and want to serve it. Eligibility details (grade levels, GPA or attendance requirements, coach approval) still need to be added.",
    confirm: true
  },
  {
    q: "How do I apply to join?",
    a: "Application steps, deadlines, and the form link will be listed here. Until then, reach out using the contact section below.",
    confirm: true
  },
  {
    q: "What do leadership members do?",
    a: "Leadership members welcome new athletes, organize team events, cheer at meets, help with outreach projects, and act as role models for the whole program. Specific duties for each role should be confirmed by the team.",
    confirm: true
  },
  {
    q: "Do I need to be a varsity athlete?",
    a: "Requirements should be confirmed by the team and coaching staff. Our goal is a track community that is welcoming to athletes of every level and event group.",
    confirm: true
  },
  {
    q: "How do track meets work?",
    a: "At a meet, athletes from several schools compete in running events (sprints, distance, relays, hurdles) and field events (jumps and throws). Athletes are scheduled into events, and results are scored for individuals and the team. Your coaches will tell you your events and call times.",
    confirm: false
  },
  {
    q: "What should I bring to a meet?",
    a: "Typical items: team uniform, spikes and training shoes, water bottle, healthy snacks, warm layers or rain gear, a towel, and a folding chair or blanket. Check with your coaches for anything specific to your events.",
    confirm: true
  },
  {
    q: "How do I find meet schedules and locations?",
    a: "See the Events page for what has been announced. Official dates, times, and locations are confirmed by the coaching staff and athletic department, so always check with them as well.",
    confirm: true
  },
  {
    q: "How can I get involved in team activities?",
    a: "Come to team events, volunteer for outreach days, cheer at meets, and talk to any member of the leadership team. Everyone is welcome.",
    confirm: false
  },
  {
    q: "How can I support the program?",
    a: "You can donate, volunteer, partner with us, or simply share our mission. Visit the Donate & Support page to see every way to help.",
    confirm: false
  }
];
/* ==========================================================================
   DONATE & SUPPORT PAGE CONTENT
   ========================================================================== */
window.SUPPORT_DATA = {
  // What donations help fund
  funds: [
    { title: "Equipment", text: "Hurdles, blocks, batons, throwing implements, and the gear every athlete needs to train safely." },
    { title: "Team Activities", text: "Team dinners, send-offs, and bonding events that turn a roster into a family." },
    { title: "Community Outreach", text: "Service projects and youth events that carry our team's impact beyond the track." },
    { title: "Athlete Support", text: "Meet-day essentials and support so every athlete can compete with confidence." }
  ],
  // Other ways to help
  ways: [
    { title: "Volunteer", text: "Help at meets, outreach days, or fundraisers. Every hand makes the day better for our athletes.", linkLabel: "Ask how to help", subject: "Volunteering with SDA Track & Field Leadership" },
    { title: "Partner With Us", text: "Local businesses and organizations can sponsor events or collaborate on community projects.", linkLabel: "Start a conversation", subject: "Partnering with SDA Track & Field Leadership" },
    { title: "Share Our Mission", text: "Follow, tell a friend, and show up. Spreading the word is one of the biggest ways to help.", linkLabel: "Get in touch", subject: "Sharing the SDA Track & Field Leadership mission" }
  ]
};