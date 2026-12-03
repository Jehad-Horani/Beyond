export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Participation' | 'Partnerships';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-beyond',
    category: 'General',
    question: 'What is Beyond Community?',
    answer:
      'Beyond Community is a Jordanian youth-led social enterprise founded to address the harmful impact of excessive social media consumption on young people. Instead of only talking about screen time, we create real-world experiences through sport, volunteering, and practical skill-building so young people can connect, grow, and contribute to society.',
  },
  {
    id: 'who-can-join',
    category: 'General',
    question: 'Who can join Beyond?',
    answer:
      'Beyond Community primarily serves Jordanian youth aged 18–27—including university students, recent graduates, aspiring builders, and civic-minded young adults. If you are looking for meaningful real-world activities, friendships, and personal growth, you are welcome to apply through our Join Us page.',
  },
  {
    id: 'only-students',
    category: 'General',
    question: 'Is Beyond only for university students?',
    answer:
      'No. In fact, according to our 2025 portfolio, 70% of Beyond participants are university graduates navigating early career life. Our programs welcome university students, job-seeking graduates, early-career professionals, and young entrepreneurs across the 18–27 age range.',
  },
  {
    id: 'what-programs',
    category: 'General',
    question: 'What programs does Beyond offer?',
    answer:
      'Beyond operates across three core pillars: Beyond Sport (dodgeball, badminton, hiking, frisbee, team tournaments, and sports days), Beyond Volunteering (community clean-ups, orphan support, clothing banks, Ramadan initiatives, and Beyond Iftar), and Beyond the Box (workshops and talks covering AI, leadership, communication, English, PMP fundamentals, entrepreneurship, and photography).',
  },
  {
    id: 'how-participate',
    category: 'Participation',
    question: 'How can I participate in an event?',
    answer:
      'You can check our Events page for open registrations or submit your interest to be notified as soon as the next session is announced. We also publish event announcements and community updates directly on Instagram at @beyond.cmty.',
  },
  {
    id: 'are-activities-free',
    category: 'Participation',
    question: 'Are Beyond activities free?',
    answer:
      'Beyond operates as a self-financing social enterprise supported by corporate sponsorships, partnerships, selective grants, and paid workshops and training. Participation terms vary by activity—many community and volunteering initiatives are accessible or sponsored, while specialized workshops may carry a fee. Specific details are always shared with each event announcement, or you can reach out via our Contact page to inquire.',
  },
  {
    id: 'how-volunteer',
    category: 'Participation',
    question: 'How can I become a volunteer?',
    answer:
      'Start by completing our Join Us membership form and selecting "Volunteering" (or "All Programs") under your areas of interest. When volunteering initiatives—such as neighborhood clean-ups, clothing banks, orphan support, or Ramadan drives—open for sign-ups, our team reaches out to registered members and shares openings on @beyond.cmty.',
  },
  {
    id: 'can-companies-collaborate',
    category: 'Partnerships',
    question: 'Can companies collaborate with Beyond?',
    answer:
      'Yes. Beyond has built 40+ company and community partnerships across the private sector, universities, and civil society. Companies collaborate with us on corporate-sponsored sports days, CSR volunteering initiatives, co-branded events, skills workshops, and graduate talent pipelines.',
  },
  {
    id: 'how-become-partner',
    category: 'Partnerships',
    question: 'How can my organization become a partner?',
    answer:
      'Visit our Partners & Sponsors page and submit the Partnership Inquiry form with your organization details and preferred collaboration area, or email us directly at beyondcommunity24@gmail.com. Our team will review your goals and follow up to design a tailored partnership.',
  },
  {
    id: 'where-operate',
    category: 'General',
    question: 'Where does Beyond operate?',
    answer:
      'Beyond Community is based in Amman, Jordan, and serves young people across Jordan through sports venues, outdoor hiking trails, studio workshop spaces, university collaborations, and neighborhood volunteering sites.',
  },
];
