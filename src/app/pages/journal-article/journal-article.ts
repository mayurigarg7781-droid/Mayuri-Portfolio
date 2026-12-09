import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  points?: string[];
}

export interface ArticleComparison {
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
}

export interface JournalPost {
  slug: string;
  badge: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  coverImage: string;
  quote: string;
  sections: ArticleSection[];
  comparison?: ArticleComparison;
  takeaways: string[];
}

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: 'ui-vs-ux-design',
    badge: 'UI / UX DESIGN',
    category: 'DESIGN BASICS',
    readTime: '5 MIN READ',
    title: 'UI vs UX Design: Understanding the difference.',
    subtitle:
      'Understanding how visual craft and human-centered problem solving work together to create digital products people actually enjoy using.',
    coverImage: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=1200',
    quote:
      'UX is how a product works and feels on a journey; UI is how every touchpoint looks, speaks, and responds along the way.',
    sections: [
      {
        heading: 'Why the two terms are often confused',
        paragraphs: [
          'When someone opens an app like ShopEase or MediCare and says "I love this design," they are reacting to both UX and UI at the same time. Because users experience the surface and the structure together, it is easy to treat both words as identical.',
          'In reality, User Experience (UX) and User Interface (UI) solve two different layers of the product puzzle. One focuses on clarity of the journey, while the other brings that journey to life visually.'
        ]
      },
      {
        heading: 'What UX Design actually owns',
        paragraphs: [
          'UX Design starts long before picking colors or fonts. It is about understanding user goals, identifying friction points, organizing information logically, and testing whether people can complete tasks effortlessly.'
        ],
        points: [
          'User Research & Personas: Understanding who you are designing for and what slows them down.',
          'Information Architecture & User Flows: Structuring screens so every next step feels obvious.',
          'Low-Fidelity Wireframes: Testing layout logic before spending hours on visual polish.',
          'Usability Testing: Observing real reactions to catch confusion early.'
        ]
      },
      {
        heading: 'What UI Design brings to the table',
        paragraphs: [
          'Once the structure is solid, UI Design translates that flow into an inviting, accessible, and consistent visual language. Every spacing token, button state, typography scale, and micro-interaction guides attention without shouting.'
        ],
        points: [
          'Visual Hierarchy: Helping the eye notice the primary action first.',
          'Typography & Contrast: Ensuring effortless readability across desktop and mobile.',
          'Design Systems & Components: Building reusable buttons, cards, and inputs that feel cohesive.',
          'Motion & Micro-interactions: Giving playful, clear feedback when users tap, hover, or submit.'
        ]
      }
    ],
    comparison: {
      leftTitle: 'UX Design Focus',
      leftItems: [
        'Solves user pain points and task friction',
        'Focuses on flows, wireframes, and research',
        'Measured by task completion & ease of use',
        'Asks: "Does this journey make sense?"'
      ],
      rightTitle: 'UI Design Focus',
      rightItems: [
        'Shapes look, feel, emotion, and brand personality',
        'Focuses on typography, color, spacing & states',
        'Measured by visual clarity & consistency',
        'Asks: "Does this interface feel intuitive & inviting?"'
      ]
    },
    takeaways: [
      'Great UI cannot rescue a confusing user flow — always validate structure first.',
      'Great UX feels invisible when paired with thoughtful, accessible UI.',
      'Learning both disciplines makes handoff with developers smoother and faster.'
    ]
  },
  {
    slug: 'figma-workflow',
    badge: 'FIGMA & DESIGN',
    category: 'DESIGN PROCESS',
    readTime: '7 MIN READ',
    title: 'From ideas to interfaces: My Figma workflow.',
    subtitle:
      'A practical look inside how I move from rough problem notes and wireframes to scalable design systems and interactive prototypes in Figma.',
    coverImage: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1200',
    quote:
      'A structured Figma workflow frees your mind from messy layers so you can spend your energy on solving real user problems.',
    sections: [
      {
        heading: 'Step 1: Framing the idea in FigJam before opening a canvas',
        paragraphs: [
          'Jumping straight into polished screens is tempting, but it usually leads to endless redesigns. For projects like FinTrack and TravelMate, I start in FigJam with sticky notes: who is the user, what is the core task, and what can we leave out?',
          'Once the main flow fits in 4 to 6 clean steps, moving into Figma frames becomes fast and intentional.'
        ]
      },
      {
        heading: 'Step 2: Grayscale wireframes for structure first',
        paragraphs: [
          'Next, I block out low-fidelity wireframes using simple rectangles and neutral grays. Removing color at this stage forces every screen to prove its hierarchy through layout, grouping, and spacing alone.'
        ],
        points: [
          'Define the primary action per screen before adding secondary links.',
          'Check thumb reach and card density early on mobile artboards.',
          'Keep labels realistic instead of using placeholder filler everywhere.'
        ]
      },
      {
        heading: 'Step 3: Styles, Auto Layout & reusable components',
        paragraphs: [
          'Before scaling into multiple screens, I set up color variables, an 8px spacing rhythm, typography styles, and core components (buttons, badges, cards, form fields). Auto Layout ensures cards expand gracefully when content grows.'
        ],
        points: [
          'Name layers clearly (e.g., Card / Header / CTA) so developers can inspect without guessing.',
          'Use component variants for default, hover, and disabled button states.',
          'Test contrast early — especially when designing rich dark-theme interfaces.'
        ]
      },
      {
        heading: 'Step 4: Prototyping & self-review',
        paragraphs: [
          'Finally, I wire key screens together in Figma Prototype mode with smooth transitions to experience the flow like a real user. Clicking through the prototype always reveals small gaps that static screens hide.'
        ]
      }
    ],
    comparison: {
      leftTitle: 'Early Exploration',
      leftItems: [
        'Problem statement & user goal notes',
        'Quick 5-step user flow mapping',
        'Low-fidelity grayscale wireframes'
      ],
      rightTitle: 'Production Polish',
      rightItems: [
        'Design tokens (color, type, spacing)',
        'Auto Layout responsive components',
        'Interactive prototype & dev handoff specs'
      ]
    },
    takeaways: [
      'Separate layout decisions (wireframes) from aesthetic decisions (UI polish).',
      'Auto Layout + clean component naming saves hours during revisions.',
      'Always click through your own prototype on a real viewport before calling it done.'
    ]
  },
  {
    slug: 'power-of-simplicity',
    badge: 'CREATIVE THINKING',
    category: 'DESIGN TIPS',
    readTime: '4 MIN READ',
    title: 'Why simplicity is the secret behind great design.',
    subtitle:
      'Discover why clean layouts, generous breathing room, and focused interactions create products users trust within seconds.',
    coverImage: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1200',
    quote:
      'Simplicity is not the absence of detail — it is the presence of clarity where every element earns its place.',
    sections: [
      {
        heading: 'Clutter creates cognitive fatigue',
        paragraphs: [
          'When every card, badge, and banner competes for attention at the same volume, users freeze. In domains like fintech (FinTrack) or healthcare (MediCare), visual overload directly reduces user trust.',
          'Simple interfaces respect the user’s time. By stripping away decorative noise and grouping related actions, people immediately know where to look and what to tap.'
        ]
      },
      {
        heading: 'Whitespace is an active design tool',
        paragraphs: [
          'Many beginners treat empty space as wasted room that needs to be filled. In reality, thoughtful padding and consistent margins act as visual pauses — separating ideas so each heading, card, and metric breathes naturally.'
        ],
        points: [
          'Use consistent spacing steps (16px, 24px, 48px, 90px) to build rhythm.',
          'Limit each section to one clear message and one primary call to action.',
          'Pair short, scannable copy with crisp contrast so nothing feels cramped.'
        ]
      },
      {
        heading: 'Simple interactions feel human',
        paragraphs: [
          'Great simplicity also shows up in behavior: a button that gives tactile feedback, a case study that opens in one click at the top of the page, or a checkout flow with fewer surprise steps. When nothing gets in the way, the experience feels effortless.'
        ]
      }
    ],
    comparison: {
      leftTitle: 'Overcrowded Approach',
      leftItems: [
        'Multiple competing CTAs on one card',
        'Tight spacing with zero visual rest',
        'Too many font sizes and loud accents'
      ],
      rightTitle: 'Intentional Simplicity',
      rightItems: [
        'One clear focal point per section',
        'Generous padding and calm alignment',
        'Cohesive palette with purposeful contrast'
      ]
    },
    takeaways: [
      'Before adding a new element to a screen, ask what can be removed or simplified.',
      'Generous whitespace elevates both readability and perceived product quality.',
      'Clarity builds trust faster than visual complexity ever can.'
    ]
  }
];

@Component({
  selector: 'app-journal-article',
  imports: [RouterLink],
  templateUrl: './journal-article.html',
  styleUrl: './journal-article.scss'
})
export class JournalArticle {
  private route = inject(ActivatedRoute);

  private slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('slug') ?? '' }
  );

  readonly article = computed<JournalPost>(() => {
    const currentSlug = this.slug();
    return JOURNAL_POSTS.find((post) => post.slug === currentSlug) ?? JOURNAL_POSTS[0];
  });

  readonly relatedArticles = computed<JournalPost[]>(() => {
    const activeSlug = this.article().slug;
    return JOURNAL_POSTS.filter((post) => post.slug !== activeSlug);
  });
}
