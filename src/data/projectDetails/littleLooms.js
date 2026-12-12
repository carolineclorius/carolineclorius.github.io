import littleLoomsHero from "../../assets/images/littlelooms.svg";

//Disover
import economistLogo from "../../assets/images/littlelooms/discover/economist-logo.svg";
import statisticsLogo from "../../assets/images/littlelooms/discover/statistics-logo.png";
import oneFindingIcon from "../../assets/images/littlelooms/discover/1finding.svg";
import twoFindingIcon from "../../assets/images/littlelooms/discover/2finding.svg";
import threeFindingIcon from "../../assets/images/littlelooms/discover/3finding.svg";
import fourFindingIcon from "../../assets/images/littlelooms/discover/4finding.svg";
import participantsIcon from "../../assets/images/shared/participants.svg";
import timeIcon from "../../assets/images/shared/time.svg";
import agedIcon from "../../assets/images/shared/aged.svg";

//define
// Key insights
import effortlessIcon from "../../assets/images/lumina/discover/online2finding.svg";
import qualityIcon from "../../assets/images/littlelooms/define/search.svg";
import visualAppealIcon from "../../assets/images/rumly/3finding.svg";

//Perona
import sofiePersona from "../../assets/images/littlelooms/define/persona-sofie.svg";

//Develop
//Wireframes
import littleLoomsDesktopLandingpage from "../../assets/images/littlelooms/develop/wireframes/desktop-landingpage.svg";
import littleLoomsDesktopProductPage from "../../assets/images/littlelooms/develop/wireframes/desktop-product-page.svg";
import littleLoomsDesktopDetailPage from "../../assets/images/littlelooms/develop/wireframes/desktop-detail-page.svg";
import littleLoomsDesktopCheckoutPage from "../../assets/images/littlelooms/develop/wireframes/desktop-checkout-page.svg";

import littleLoomsPhoneLandingpage from "../../assets/images/littlelooms/develop/wireframes/phone-landingpage.svg";
import littleLoomsPhoneProductPage from "../../assets/images/littlelooms/develop/wireframes/phone-product-page.svg";
import littleLoomsPhoneDetailPage from "../../assets/images/littlelooms/develop/wireframes/phone-detail-page.svg";
import littleLoomsPhoneCheckoutPage from "../../assets/images/littlelooms/develop/wireframes/phone-checkout-page.svg";

//visual identity
import littleLoomsMoodboard from "../../assets/images/littlelooms/develop/visual-identity/moodboard.svg";

import littleLoomsPrimaryColors from "../../assets/images/littlelooms/develop/visual-identity/primary-colors.svg";
import littleLoomsSecondaryColors from "../../assets/images/littlelooms/develop/visual-identity/secondary-colors.svg";

import littleLoomsPrimaryButtons from "../../assets/images/littlelooms/develop/visual-identity/primary-buttons.svg";
import littleLoomsSecondaryButtons from "../../assets/images/littlelooms/develop/visual-identity/secondary-buttons.svg";
import littleLoomsInputField from "../../assets/images/littlelooms/develop/visual-identity/input-field.svg";

import littleLoomsTopNavIcons from "../../assets/images/littlelooms/develop/visual-identity/top-nav-icons.svg";
import littleLoomsFilteringIcon from "../../assets/images/littlelooms/develop/visual-identity/filtering-icon.svg";
import littleLoomsOtherIcons from "../../assets/images/littlelooms/develop/visual-identity/other-icons.svg";

import littleLoomsProductCard from "../../assets/images/littlelooms/develop/visual-identity/product-card.svg";
import littleLoomsProductCardHover from "../../assets/images/littlelooms/develop/visual-identity/product-card-hover.svg";

import littleLoomsGraphicElements from "../../assets/images/littlelooms/develop/visual-identity/graphic-elements.svg";

import littleLoomsPrimaryLogo from "../../assets/images/littlelooms/develop/visual-identity/logo-primary.svg";
import littleLoomsSecondaryLogo from "../../assets/images/littlelooms/develop/visual-identity/logo-secondary.svg";
import littleLoomsSubmarkLogo from "../../assets/images/littlelooms/develop/visual-identity/logo-submark.svg";
import littleLoomsFavicon from "../../assets/images/littlelooms/develop/visual-identity/favicon.svg";

//Design process
import littleLoomsSketching from "../../assets/images/littlelooms/develop/design-process/sketch.svg";
import littleLoomsDesignWireframe from "../../assets/images/littlelooms/develop/design-process/wireframe.svg";
import littleLoomsPrototype from "../../assets/images/littlelooms/develop/design-process/prototype.svg";

//Testing
import littleLoomsTestingBefore from "../../assets/images/littlelooms/develop/testing/before.svg";
import littleLoomsTestingAfter from "../../assets/images/littlelooms/develop/testing/after.svg";

// Deliver
import littleLoomsDesktopVideo from "../../assets/images/littlelooms/deliver/little-looms-desktop.mov";
import littleLoomsMobileVideo from "../../assets/images/littlelooms/deliver/little-looms-mobile.mov";
import littleLoomsCodedVideo from "../../assets/images/littlelooms/deliver/coded-desktop.mov";
import littleLoomsMockup from "../../assets/images/littlelooms/deliver/mockup.svg";

const littleLooms = {
  project: "little-looms",
  slug: "little-looms",
  number: "02",
  title: "Little Looms",
  heroImage: littleLoomsHero,
  summary:
    "A online retail concept bringing together carefully selected children's fashion brands.",

  overview: [
    {
      label: "Client",
      value: "Semester project",
    },
    {
      label: "Duration",
      value: "4 weeks",
    },
    {
      label: "Team",
      value: "5 designers",
    },
    {
      label: "My role",
      value:
        "UX Research, UX/UI Design, Interactive Prototyping & Front-end Development",
    },
    {
      label: "Design tools",
      value: "Figma, FigJam and Photoshop",
    },
    {
      label: "Technologies",
      value: "React and Visual Studio Code",
    },
    {
      label: "Methods",
      value: "Research and design",
    },
  ],

  discover: {
    problem: {
      title: "Problem and context",
      paragraphs: [
        "Shopping for children's clothing online makes it difficult to evaluate quality, materials and sizing.",
        "At the same time, parents expect an experience that feels inspiring, trustworthy and easy to navigate.",
      ],
      conclusion:
        "This project explores how Little Looms can create a shopping experience that feels inspiring, trustworthy and easy to navigate.",
    },

    researchApproach: {
      title: "Research approach",
      description:
        "We combined secondary research with primary research to identify key patterns in shopping behaviour.",
    },

    secondaryResearch: {
      title: "Secondary research",

      items: [
        {
          logo: economistLogo,
          title: "Women drive purchasing",
          description:
            "87% of children's sleep products are purchased by women.",
        },

        {
          logo: statisticsLogo,
          title: "Online shopping is widespread",
          description: "82% of Danes shopped online within three months.",
        },

        {
          logo: statisticsLogo,
          title: "Social media inspires",
          description: "Instagram is widely used by women aged 25–34.",
        },
      ],
    },

    primaryResearch: {
      title: "Primary research",

      description: "Based on seven semi-structured interviews.",

      facts: [
        {
          icon: participantsIcon,
          value: "7 participants",
        },
        {
          icon: timeIcon,
          value: "15-20 min.",
        },
        {
          icon: agedIcon,
          value: "Aged 25-40",
        },
      ],

      findings: [
        {
          icon: oneFindingIcon,
          // Where the icon is drawn inside its 56x48 SVG (x, y, width, height),
          // used to size the icons evenly
          iconBox: [6.5, 2.5, 43, 43],
          // Optical correction so this icon looks as large as the others
          iconScale: 1.08,
          title: "Finding 1",

          heading: "Primary decision-makers",

          summary:
            "Mothers took primary responsibility for buying their children's clothes.",

          quotes: [
            {
              text: "I’m primarily the one who buys the clothes. My husband may buy something occasionally, but I’m usually the one keeping track of what they need",
              participant: "Participant 1",
            },
            {
              text: "I do it most of the time. My husband only buys something occasionally if they urgently need it",
              participant: "Participant 3",
            },
            {
              text: "I’m almost always the one who buys the clothes",
              participant: "Participant 5",
            },
          ],
        },

        {
          icon: twoFindingIcon,
          // Where the icon is drawn inside its 56x48 SVG (x, y, width, height),
          // used to size the icons evenly
          iconBox: [10.5, 2.5, 35, 43],
          title: "Finding 2",

          heading: "Quality over price",

          summary:
            "Quality, materials and design were prioritised over the lowest price.",

          quotes: [
            {
              text: "I’d say quality. If it’s well made and lasts a long time, I think the price is easier to justify",
              participant: "Participant 1",
            },
            {
              text: "Quality is important to me because the clothes get used a lot. I also care about materials, and design matters too",
              participant: "Participant 3",
            },
            {
              text: "I think a lot about design, quality and how the material feels",
              participant: "Participant 2",
            },
          ],
        },

        {
          icon: threeFindingIcon,
          // Where the icon is drawn inside its 56x48 SVG (x, y, width, height),
          // used to size the icons evenly
          iconBox: [6.5, 2.5, 43, 43],
          title: "Finding 3",

          heading: "Sustainability vs. aesthetics",

          summary: "Aesthetics still strongly influenced sustainable choices.",

          quotes: [
            {
              text: "Yes, but I also have to admit that I still choose something because I think it looks beautiful",
              participant: "Participant 2",
            },
            {
              text: "Yes, but I also choose a lot based on what I think looks beautiful",
              participant: "Participant 6",
            },
            {
              text: "Yes, but it still has to be something I think looks beautiful",
              participant: "Participant 4",
            },
          ],
        },

        {
          icon: fourFindingIcon,
          // Where the icon is drawn inside its 56x48 SVG (x, y, width, height),
          // used to size the icons evenly
          iconBox: [6.5, 2.5, 43, 43],
          // Optical correction so this icon looks as large as the others
          iconScale: 0.95,
          title: "Finding 4",

          heading: "Product information matters",

          summary:
            "Materials and sizing were key to reducing purchase uncertainty.",

          quotes: [
            {
              text: "I almost always look at materials and the size guide",
              participant: "Participant 1",
            },
            {
              text: "I almost always look at materials and sizing",
              participant: "Participant 3",
            },
            {
              text: "Yes, especially materials",
              participant: "Participant 4",
            },
          ],
        },
      ],
    },
  },

  define: {
    insights: [
      {
        icon: effortlessIcon,
        text: "Shopping needs to feel effortless",
      },
      {
        icon: qualityIcon,
        text: "Quality must be easy to evaluate",
      },
      {
        icon: visualAppealIcon,
        text: "Visual appeal shapes decisions",
      },
      {
        icon: fourFindingIcon,
        text: "Clarity builds confidence",
      },
    ],

    personas: {
      title: "Persona",
      intro:
        "The persona brings these insights together into a representative user profile.",
      items: [
        {
          image: sofiePersona,
          name: "Sofie",
          age: 32,
          description: "Busy quality-conscious mother",
          details: [
            {
              icon: "age",
              text: "Mother of two (2 and 5 years old)",
            },
            {
              icon: "work",
              text: "Busy everyday life with work and kids",
            },
          ],

          quote:
            "I want to find clothes that look beautiful and last — without spending too much time searching online",

          motivations: [
            "Find well-made clothes that last",
            "Choose quality materials",
            "Make more conscious choices",
          ],

          behaviours: [
            "Primarily shops for children’s clothing online",
            "Finds inspiration on Instagram",
            "Checks materials and sizing before buying",
          ],

          frustrations: [
            "Unclear product information",
            "Overwhelming webshops",
            "Uncertainty about quality and sizing",
          ],

          needs: [
            "Clear material and sizing information",
            "Visual inspiration and styling",
            "A simple, easy-to-navigate shopping experience",
          ],
        },
      ],
    },

    questions: [
      "How might we help busy parents quickly find relevant children’s clothing?",
      "How might we make quality, materials and sizing easy to evaluate online?",
      "How might we create an inspiring shopping experience without making it overwhelming?",
    ],
    requirements: [
      {
        title: "Easy navigation",
        description: "Help busy parents find relevant products quickly.",
      },
      {
        title: "Clear product information",
        description: "Make materials, quality and sizing easy to understand.",
      },
      {
        title: "Visual inspiration",
        description: "Use styling and imagery to inspire purchase decisions.",
      },
      {
        title: "Trust-building content",
        description:
          "Support confident decisions through clear and credible information.",
      },
      {
        title: "Balanced experience",
        description:
          "Combine visual appeal with a simple and functional shopping experience.",
      },
    ],
  },

  develop: {
    wireframes: {
      title: "Wireframes",
      description:
        "Low-fidelity wireframes were used to explore the webshop structure, responsive layouts and the user flow before moving into visual design.",

      groups: [
        {
          title: "Desktop",

          images: [
            {
              src: littleLoomsDesktopLandingpage,
              alt: "Little Looms desktop landing page wireframe",
              caption: "Landing page",
            },
            {
              src: littleLoomsDesktopProductPage,
              alt: "Little Looms desktop product page wireframe",
              caption: "Product page",
            },
            {
              src: littleLoomsDesktopDetailPage,
              alt: "Little Looms desktop product detail page wireframe",
              caption: "Detail product page",
            },
            {
              src: littleLoomsDesktopCheckoutPage,
              alt: "Little Looms desktop checkout page wireframe",
              caption: "Checkout page",
            },
          ],
        },

        {
          title: "Phone",

          images: [
            {
              src: littleLoomsPhoneLandingpage,
              alt: "Little Looms mobile landing page wireframe",
              caption: "Landing page",
            },
            {
              src: littleLoomsPhoneProductPage,
              alt: "Little Looms mobile product page wireframe",
              caption: "Product page",
            },
            {
              src: littleLoomsPhoneDetailPage,
              alt: "Little Looms mobile product detail page wireframe",
              caption: "Detail page",
            },
            {
              src: littleLoomsPhoneCheckoutPage,
              alt: "Little Looms mobile checkout page wireframe",
              caption: "Checkout page",
            },
          ],
        },
      ],
    },

    visualIdentity: {
      title: "Visual identity",
      description:
        "The visual identity combines a playful, harmonious and naive expression with a clear and easy-to-navigate shopping experience.",

      moodboard: {
        title: "Moodboard",
        image: {
          src: littleLoomsMoodboard,
          alt: "Little Looms moodboard expressing a playful, harmonious and naïve visual direction",
        },
      },

      typography: {
        title: "Typography",

        items: [
          {
            label: "Heading",
            font: "Schoolbell",
            fontFamily: '"Schoolbell", cursive',
            description:
              "Adds a playful and childlike feel to the visual identity.",
          },
          {
            label: "Body",
            font: "Inter",
            fontFamily: '"Inter", sans-serif',
            description:
              "Keeps body text clear and easy to read throughout the shopping experience.",
          },
        ],
      },

      colors: {
        primary: {
          title: "Primary colors",
          image: {
            src: littleLoomsPrimaryColors,
            alt: "Little Looms primary color palette",
          },
        },

        secondary: {
          title: "Secondary colors",
          image: {
            src: littleLoomsSecondaryColors,
            alt: "Little Looms secondary color palette",
          },
        },
      },

      uiComponents: {
        title: "UI components",

        items: [
          {
            title: "Primary buttons",
            image: {
              src: littleLoomsPrimaryButtons,
              alt: "Little Looms primary buttons",
            },
          },
          {
            title: "Secondary buttons",
            image: {
              src: littleLoomsSecondaryButtons,
              alt: "Little Looms secondary buttons",
            },
          },
          {
            title: "Input field",
            image: {
              src: littleLoomsInputField,
              alt: "Little Looms search input field",
            },
          },
          {
            title: "Profile card",
            image: {
              src: littleLoomsProductCard,
              alt: "Little Looms product card",
            },
          },
          {
            title: "Icon style",
            items: [
              {
                title: "Top-nav",
                layout: "top-nav",
                image: {
                  src: littleLoomsTopNavIcons,
                  alt: "Little Looms top navigation icons",
                },
              },
              {
                title: "Filtering",
                layout: "filtering",
                image: {
                  src: littleLoomsFilteringIcon,
                  alt: "Little Looms filtering icon",
                },
              },
              {
                title: "Other examples",
                layout: "bottom-nav",
                image: {
                  src: littleLoomsOtherIcons,
                  alt: "Additional Little Looms interface icons",
                },
              },
            ],
          },
          {
            title: "With hover effect",
            image: {
              src: littleLoomsProductCardHover,
              alt: "Little Looms product card with hover effect",
            },
          },
        ],
      },

      graphicElements: {
        title: "Graphic elements",
        description:
          "Hand-drawn graphic elements used across the website and social media to support the playful and naive visual identity.",

        image: {
          src: littleLoomsGraphicElements,
          alt: "Hand-drawn graphic elements used in the Little Looms visual identity",
        },
      },

      logos: {
        title: "Logo variations",

        items: [
          {
            title: "Primary logo",
            description:
              "The complete logo with the hand-drawn icons integrated. Used for website hero sections and larger brand applications.",
            image: {
              src: littleLoomsPrimaryLogo,
              alt: "Little Looms primary logo",
            },
          },
          {
            title: "Secondary logo",
            description:
              "A simplified version with a more compact composition. Used in onboarding and smaller interface elements.",
            image: {
              src: littleLoomsSecondaryLogo,
              alt: "Little Looms secondary logo",
            },
          },
          {
            title: "Submark logo",
            description:
              "The “LOOMS” wordmark with the icon. Used where space is limited.",
            image: {
              src: littleLoomsSubmarkLogo,
              alt: "Little Looms submark logo",
            },
          },
          {
            title: "Favicon",
            description:
              "The hand-drawn icon. Used as a favicon, app icon and for small-scale branding.",
            image: {
              src: littleLoomsFavicon,
              alt: "Little Looms favicon",
            },
          },
        ],
      },
    },

    designProcess: {
      title: "From sketching to finished design",

      items: [
        {
          title: "Sketching",
          image: littleLoomsSketching,
          alt: "Initial Little Looms landing page sketch",
        },
        {
          title: "Wireframes",
          image: littleLoomsDesignWireframe,
          alt: "Little Looms landing page wireframe",
        },
        {
          title: "Prototyping",
          image: littleLoomsPrototype,
          alt: "Finished Little Looms landing page design",
        },
      ],
    },

    testing: {
      title: "Testing",
      description:
        "We conducted multiple Think Aloud tests with different participants throughout the design process.",

      feedback: ["The size guide was difficult to scan and compare."],

      changes: [
        "Added clear sections and a more structured table layout.",
        "Improved readability while keeping the visual identity consistent.",
      ],

      imageSize: "normal",

      before: {
        src: littleLoomsTestingBefore,
        alt: "Little Looms size guide before usability testing",
      },

      after: {
        src: littleLoomsTestingAfter,
        alt: "Little Looms size guide after usability testing with clearer sections",
      },
    },
  },

  deliver: {
    prototype: {
      title: "High fidelity - Figma",
      description:
        "The final interactive prototype reflects the solution after user testing and iterative design improvements.",

      items: [
        {
          id: "desktop",
          title: "Desktop prototype",
          device: "desktop",

          media: {
            type: "video",
            src: littleLoomsDesktopVideo,
            alt: "Little Looms desktop prototype",
          },

          link: {
            label: "Open desktop prototype",
            href: "https://www.figma.com/proto/4sFs3W206XiXGdIT0VcNqu/Eksamensprojekt---Customer-Experience?node-id=2580-987&t=W8Zzr77jLRxQQUEV-0&scaling=min-zoom&content-scaling=fixed&page-id=954%3A6&starting-point-node-id=2580%3A987 ",
          },
        },

        {
          id: "phone",
          title: "Mobile prototype",
          device: "phone",

          media: {
            type: "video",
            src: littleLoomsMobileVideo,
            alt: "Little Looms mobile prototype",
          },

          link: {
            label: "Open mobile prototype",
            href: "https://www.figma.com/proto/4sFs3W206XiXGdIT0VcNqu/Eksamensprojekt---Customer-Experience?node-id=2969-17257&t=W8Zzr77jLRxQQUEV-0&scaling=min-zoom&content-scaling=fixed&page-id=954%3A6&starting-point-node-id=3752%3A12414 ",
          },
        },
      ],
    },
    codedSolution: {
      frameVariant: "little-looms",
      title: "Coded implementation",
      description:
        "The project was developed as a coded React prototype. Due to the project scope, only selected features were implemented.",

      device: "desktop",

      media: {
        type: "video",
        src: littleLoomsCodedVideo,
        alt: "Little Looms coded implementation",
      },

      link: {
        label: "Open the programmed solution",
        href: "https://carolineclorius.github.io/customer-experience-exam/",
      },
    },
    socialMedia: [],

    mockup: {
      className: "image-gallery--small",
      title: "Real-life mockup",
      description:
        "A bus stop poster created to bring Little Looms' playful visual identity into an everyday setting and connect with parents.",
      image: littleLoomsMockup,
      alt: "Little Looms campaign poster displayed at a bus stop",
    },

    reflection: [
      "Research helped us balance a playful visual identity with the clarity needed in a retail experience. Designing for both children and parents showed me how visual expression can build emotion while usability builds trust. Developing the visual identity across the webshop and campaign material taught me the importance of a consistent brand experience.",
    ],
  },
};

export default littleLooms;
