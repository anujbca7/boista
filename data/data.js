/**
 * TWIXHOTEL — data.js
 * All site content as placeholders. Replace with API fetch for backend.
 */
const TH = {
  site: {
    name: "TwiXHotel",
    tagline: "Hotel Management as SaaS",
    logo: "assets/img/logo.png",
    copyright: "Copyright © BOISTA 2026 All Rights Reserved.",
  },

  nav: [
    { label: "Features", href: "#features" },
    { label: "Templates", href: "#templates" },
    { label: "Pricing", href: "#pricing" },
    { label: "How to start", href: "#howtostart" },
    { label: "Contact Us", href: "contact.html" },
  ],

  languages: ["English", "Arabic", "French", "Spanish"],

  /* ── HERO ─────────────────────────────────────────────── */
  hero: {
    title: "Simplify Your Hotel Business with Our Innovative Software",
    subtitle:
      "Experience the future of hotel management with our powerful software. Optimize processes, enhance guest satisfaction, and unlock success.",
    cta_primary: { label: "Get Started", href: "register.html" },
    cta_secondary: { label: "Start Free Trial", href: "register.html" },
    dashboard_img: "assets/img/hero/dashboard.png",
  },

  /* ── HIGHLIGHTED FEATURES ─────────────────────────────── */
  highlighted_features: {
    title: "Everything You Need to Grow Your Business",
    sub: "Our features are designed to simplify every part of hotel management. From bookings to guest services, we focus on giving a great experience.",
    items: [
      {
        title: "Admin Dashboard",
        desc: "Access a centralized control panel to manage bookings, oversee operations, and monitor performance in real time for smarter, data-driven decisions.",
        img: "assets/img/features/feature1.png",
      },
      {
        title: "Flexible Room Assignment",
        desc: "Our algorithm ensures that guest preferences and available accommodations are matched as closely as possible, giving you the freedom to assign rooms effectively. Boost visitor satisfaction with flexible, dynamic room assignments.",
        img: "assets/img/features/feature2.png",
      },
      {
        title: "Complete Reservation Control",
        desc: "Manage your reservations more effectively than before. With the full control over booking management that our software gives you, you can effectively manage each step of the reservation process with accuracy and ease.",
        img: "assets/img/features/feature3.png",
      },
      {
        title: "Flexible Payment Option",
        desc: "It offers a variety of payment methods to meet your preferences. We provide flexibility to suit every visitor and expedite your financial transactions, regardless of your preference for the ease of online gateways or the comfort of cash payments.",
        img: "assets/img/features/feature4.png",
      },
      {
        title: "Setting & Customization",
        desc: "Take charge of various settings and personalization choices. Create a unique identity, policy, and personality for your hotel simply. Modify the system to precisely match your goals and functional needs.",
        img: "assets/img/features/feature5.png",
      },
      {
        title: "Reporting & Analytics",
        desc: "Use our analytics and reporting tools to make decisions based on facts. Get access to essential booking analytics that will allow you to maximize the efficiency and profitability of your hotel.",
        img: "assets/img/features/feature6.png",
      },
      {
        title: "User Friendly Interface",
        desc: "Our user-friendly interface simplifies your experience. Whether you're a guest or a member of the hotel staff, easily browse the system. Take advantage of a smooth and user-friendly design that guarantees a trouble-free experience.",
        img: "assets/img/features/feature7.jpg",
      },
      {
        title: "Powerful Features Built for Growth",
        desc: "Our system is designed to simplify hotel operations, improve efficiency, and enhance guest satisfaction through smart and intuitive tools.",
        img: "assets/img/features/feature8.jpg",
      },
    ],
  },

  /* ── BENEFITS ─────────────────────────────────────────── */
  benefits: {
    title: "Benefits of Our Software",
    sub: "Achieve seamless operations and outstanding guest satisfaction with our reliable software solution.",
    list: [
      "Enhanced Guest Experience",
      "Efficient Room Management",
      "Customization & Flexibility",
      "Data Driven Decisions",
      "Hassle Free Onboarding",
      "Switch Templates With a Single Click",
      "Mobile Friendly Design",
    ],
    img: "assets/img/misc/benefits.png",
  },

  /* ── INNOVATIONS (9 feature cards) ───────────────────── */
  innovations: {
    title: "Dive Into Our Impressive Hotel Innovations",
    sub: "Explore our suite of features tailored to meet your needs. Discover how our software enhances efficiency and elevates guest experiences, ensuring excellence in every aspect of hotel management.",
    items: [
      {
        icon: "⚙️",
        title: "Easy Configuration",
        desc: "Simplify your hotel management setup with TWIX Hotel. Our user-friendly interface makes configuration a breeze, allowing you to customize and optimize your operations easily.",
        img: "assets/img/misc/feat-config.jpg",
      },
      {
        icon: "👥",
        title: "Staff Management",
        desc: "Assign roles, enhance collaboration, and boost productivity with ease. Simplify your hotel's operations and improve guest experiences.",
        img: "assets/img/misc/feat-staff.jpg",
      },
      {
        icon: "🔐",
        title: "Roll Based Access",
        desc: "Limit access to data by allocating particular permissions according to roles. Optimize operational efficiency while maintaining a secure environment with precise control.",
        img: "assets/img/misc/feat-access.jpg",
      },
      {
        icon: "🛏️",
        title: "Room Management",
        desc: "Our user-friendly software makes room management easier by streamlining the process for both employees and visitors. Take control of your rooms from allocation to activity tracking.",
        img: "assets/img/misc/feat-room.jpg",
      },
      {
        icon: "📋",
        title: "Booking Management",
        desc: "From check-in to check-out, stay in complete control of your hotel bookings. Set policies, manage availability, and provide a simple booking experience for your guests.",
        img: "assets/img/misc/feat-booking.jpg",
      },
      {
        icon: "🛍️",
        title: "Shop Management",
        desc: "Expand the sources of income for your hotel. Empower shop managers and effortlessly oversee many stores. Payments are made easily and directly to the shop manager by customers.",
        img: "assets/img/misc/feat-shop.jpg",
      },
      {
        icon: "🍽️",
        title: "Food Management",
        desc: "From the admin panel, easily add a variety of foods for each shop and set prices easily. Simplify your offerings, keep menus up-to-date, and provide guests with a delightful experience.",
        img: "assets/img/misc/feat-food.jpg",
      },
      {
        icon: "🧾",
        title: "Point of Sale",
        desc: "With our Point of Sale module, enjoy smooth food sales in your hotel stores. Shop managers oversee effective sales operations with our user-friendly POS system.",
        img: "assets/img/misc/feat-pos.jpg",
      },
      {
        icon: "🧹",
        title: "Room Cleaning Management",
        desc: "Improve your hotel's cleaning operations with the integration of our Cleaning App. Empower your cleaning staff to efficiently update room statuses and deliver exceptional guest experiences.",
        img: "assets/img/misc/feat-clean.jpg",
      },
    ],
  },

  /* ── TEMPLATES ────────────────────────────────────────── */
  templates: {
    title: "Choose your Website's Template & Get Perfect Look",
    sub: "Select from our expertly crafted hotel website templates and give your property the polished online presence it deserves.",
    items: [
      {
        name: "Luxury",
        img: "assets/img/templates/luxury.png",
        demo: "https://script.viserlab.com/twixhotel/luxury/",
      },
      {
        name: "Oasis",
        img: "assets/img/templates/oasis.png",
        demo: "https://script.viserlab.com/twixhotel/oasis/",
      },
    ],
  },

  /* ── PRICING ──────────────────────────────────────────── */
  pricing: {
    title: "Choose Our Billing Cycle",
    sub: "With our customizable billing cycles, you can optimize cash flow and streamline your financial processes effortlessly.",
    plans: [
      {
        name: "Free",
        price: "$0.00",
        currency: "USD",
        badge: "14 days Free Trial",
        features: [
          "Full Access to All Features",
          "14-Day Free Trial",
          "No Credit Card Required",
          "Email Support",
          "1 Hotel Property",
        ],
        cta: "Start Free Trial",
        href: "register.html",
        popular: false,
      },
      {
        name: "Starter",
        price: "$29",
        currency: "USD / month",
        badge: "Most Popular",
        features: [
          "Full Access to All Features",
          "Unlimited Bookings",
          "Up to 50 Rooms",
          "Priority Email Support",
          "2 Hotel Properties",
          "Analytics Dashboard",
        ],
        cta: "Get Started",
        href: "register.html",
        popular: true,
      },
      {
        name: "Professional",
        price: "$79",
        currency: "USD / month",
        badge: "Best Value",
        features: [
          "Everything in Starter",
          "Unlimited Rooms",
          "Unlimited Properties",
          "24/7 Priority Support",
          "Custom Domain",
          "Advanced Analytics",
          "White-label Option",
        ],
        cta: "Get Started",
        href: "register.html",
        popular: false,
      },
    ],
  },

  /* ── FREE TRIAL CTA ───────────────────────────────────── */
  free_trial: {
    title: "Try It for Free",
    sub: "Uncover excellence in hotel management. Experience the innovation in hotel management.",
    cta: "Try 14 Days Free Trial",
    href: "register.html",
    img: "assets/img/misc/cta-illustration.png",
  },

  /* ── HOW TO START (7 steps) ───────────────────────────── */
  how_to_start: {
    title: "How to Start?",
    sub: "Embark on your hotel management journey with ease by following these simple steps.",
    steps: [
      {
        step: 1,
        title: "Sign up & choose a pricing plan",
        desc: "Begin your journey by signing up and selecting the ideal pricing plan for your hotel. We provide customizable solutions suitable for establishments of any scale.",
        img: "assets/img/steps/step-1.jpg",
      },
      {
        step: 2,
        title: "Complete the payment process",
        desc: "Simply proceed with the secure payment process. Choose from various payment methods for a hassle-free transaction.",
        img: "assets/img/steps/step-2.jpg",
      },
      {
        step: 3,
        title: "Configure your system",
        desc: "Customize the settings and preferences of your hotel's online page to offer a distinctive and customized experience.",
        img: "assets/img/steps/step-3.jpg",
      },
      {
        step: 4,
        title: "Choose a template for your website",
        desc: "Choose from our selection of expertly created templates to give the web presence of your hotel a polished and welcoming appearance.",
        img: "assets/img/steps/step-4.jpg",
      },
      {
        step: 5,
        title: "Access hotel admin panel",
        desc: "Once configured, dive into the Hotel Admin Panel. A centralized hub for managing bookings, rooms, and guest interactions.",
        img: "assets/img/steps/step-5.jpg",
      },
      {
        step: 6,
        title: "Add hotel data & configure setting",
        desc: "Efficiently populate your system with hotel data. Fine-tune settings, room details, and other essentials to ensure accuracy and precision.",
        img: "assets/img/steps/step-6.jpg",
      },
      {
        step: 7,
        title: "Go live",
        desc: "After configuring your system to perfection, it's time to launch your hotel into the digital realm and welcome guests with open arms.",
        img: "assets/img/steps/step-7.jpg",
      },
    ],
  },

  /* ── REVIEWS ──────────────────────────────────────────── */
  reviews: {
    title: "Customer Review",
    sub: "Explore reviews from our satisfied customers, sharing their experiences and insights on how our software has revolutionized their hotel management processes.",
    items: [
      {
        name: "Emily Turner",
        role: "Hotel Manager",
        company: "Snova Voyage",
        avatar: "assets/img/reviews/r1.jpg",
        rating: 5,
        text: "Managing a small inn is a breeze with TwixHotel. It not only met our needs but exceeded expectations. It's intuitive, efficient, and has simplified our entire process.",
      },
      {
        name: "David Thompson",
        role: "Resort Manager",
        company: "Obario",
        avatar: "assets/img/reviews/r2.jpg",
        rating: 5,
        text: "TwixHotel has met every expectation for our resort. The ability to configure settings, manage bookings, and the overall user experience are exceptional. It has become an integral part of our daily operations.",
      },
      {
        name: "Md. Sohanur Rahman",
        role: "Managing Director",
        company: "Ayman Beach Resort",
        avatar: "assets/img/reviews/r3.jpg",
        rating: 5,
        text: "TwixHotel has transformed the way we manage bookings at my boutique hotel. The system's intuitive features and seamless admin panel have truly elevated our operations. A must-have for any hotelier!",
      },
    ],
  },

  /* ── NEWSLETTER ───────────────────────────────────────── */
  newsletter: {
    ticker: "✦ Stay Connected, Stay Informed ✦",
    title: "Updates Straight to Your Inbox",
    sub: "Subscribe to our newsletter and enjoy exclusive updates, knowing your privacy is safeguarded. We guarantee not to share your information with any third party.",
    placeholder: "Enter your email address",
    btn: "Subscribe",
  },

  /* ── CONTACT ──────────────────────────────────────────── */
  contact: {
    hero_title: "We'd love to talk to you",
    form_title: "Talk to Us",
    form_sub:
      "If you have any questions about TwixHotel, please contact us through the support chat.",
    hero_img: "assets/img/misc/contact-hero.png",
    form_img: "assets/img/misc/contact-dots.png",
  },

  /* ── PRIVACY POLICY ───────────────────────────────────── */
  privacy: {
    title: "Privacy Policy",
    intro:
      "This Privacy Policy describes how Twixhotel collects, uses, and discloses your personal information in connection with your use of our SaaS hotel management web application.",
    sections: [
      {
        heading: "Information We Collect",
        items: [
          "Account Information: When you create an account with the App, we collect your name, email address, phone number, and password.",
          "Hotel Information: You may provide information about your hotel, such as its name, location, contact information, room types, rates, and amenities.",
          "Guest Information: You may collect and store guest information through the App, such as names, contact information, arrival and departure dates, room preferences, and payment information.",
          "Usage Data: We may collect information about your use of the system, such as the features you access, the pages you visit, and the date and time of your activity.",
          "Device Information: We may collect information about the device you use to access the system, such as its type, operating system, and browser information.",
        ],
      },
      {
        heading: "How We Use Information",
        items: [
          "To provide and operate the system and its features, including managing your hotel bookings, processing payments, and communicating with you.",
          "To analyze usage data to improve the system and personalize your experience.",
          "To send you important information about the system, such as updates, security alerts, and support messages.",
          "To market and advertise our services to you and others.",
        ],
      },
      {
        heading: "How We Share Information",
        items: [
          "We may share your information with third-party service providers who help us operate the system, such as payment processors, data analytics providers, and customer support providers.",
          "We may disclose your information if required by law, such as in response to a court order or subpoena.",
          "We may also disclose your information if we believe it is necessary to protect the rights, property, or safety of ourselves, our users, or others.",
        ],
      },
      {
        heading: "Data Retention",
        text: "We will retain your information for as long as necessary to provide you with the system and its features, and to comply with our legal obligations. After that, we will either delete your personal information or anonymize it, unless legal requirements prevent us from doing so.",
      },
      {
        heading: "Your Choices",
        text: "You can access and update your account information at any time by logging into your account settings.",
      },
      {
        heading: "Data Security",
        text: "We use reasonable security measures to protect your information from unauthorized access, disclosure, alteration, or destruction. However, no security measures are perfect, and we cannot guarantee the security of your information.",
      },
      {
        heading: "Links to Other Websites",
        text: "The system may contain links to other websites that are not operated by us. We are not responsible for the privacy practices of these websites and encourage you to read their privacy policies before you visit them.",
      },
      {
        heading: "Children's Privacy",
        text: "The system is not intended for children under the age of 13. We do not knowingly collect personal information from children under the age of 13. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us.",
      },
      {
        heading: "Changes to this Policy",
        text: "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on the System. You are advised to review this Privacy Policy periodically for any changes.",
      },
      {
        heading: "Contact Us",
        text: "If you have any questions about this Privacy Policy, please contact us.",
      },
    ],
  },

  /* ── TERMS OF SERVICE ─────────────────────────────────── */
  terms: {
    title: "Terms of Service",
    intro:
      "These Terms and Conditions govern your access to and use of TwixHotel provided by us. By accessing or using the system, you agree to be bound by these Terms. If you disagree with any of these Terms, you may not use the Application.",
    sections: [
      {
        heading: "Eligibility",
        text: "To use the System, you must be at least 18 years old and have the legal capacity to enter into contracts.",
      },
      {
        heading: "Account",
        text: "You may need to create an account to access certain features of the system. You are responsible for maintaining the confidentiality of your account information and password, and for any activity that occurs under your account.",
      },
      {
        heading: "Fees and Payment",
        text: "You agree to pay the fees for the system as described in the applicable pricing plan you choose. We reserve the right to change the fees or pricing plans at any time. You are responsible for all taxes and other charges associated with your use of the system.",
      },
      {
        heading: "Use of the System",
        text: "You agree to use the system only for its intended purpose and under these Terms and all applicable laws and regulations. You may not use the system for any illegal or unauthorized purpose, including, but not limited to, hacking, spamming, or distributing malware. You may not share your account with anyone else.",
      },
      {
        heading: "Content",
        text: "The system may contain content that is protected by copyright, trademark, or other intellectual property rights. You may not modify, publish, distribute, or create derivative works of this content without our prior written consent.",
      },
      {
        heading: "Third-Party Services",
        text: "The system may contain links to or integrate with third-party services. We are not responsible for the content or privacy practices of these services, and we encourage you to read their terms and conditions before using them.",
      },
      {
        heading: "Termination",
        text: "We may terminate your access to the system for any reason, at any time, without notice. You may terminate your account at any time, but you will remain liable for any fees you have incurred.",
      },
      {
        heading: "Indemnity",
        text: "You agree to indemnify and hold us harmless from and against any claims, losses, damages, liabilities, costs, and expenses (including reasonable attorneys' fees) arising out of your use of the system.",
      },
      {
        heading: "Entire Agreement",
        text: "These Terms constitute the entire agreement between you and us regarding your use of the system.",
      },
      {
        heading: "Contact Us",
        text: "If you have any questions about these Terms, please contact us.",
      },
    ],
  },
};
