import { Language, PropertyFeature } from '../types/property';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
    demoBanner: string;
  };
  nav: {
    home: string;
    buy: string;
    rent: string;
    sell: string;
    commercial: string;
    luxuryHomes: string;
    newDevelopments: string;
    about: string;
    contact: string;
    searchProperty: string;
    loginSignUp: string;
    accountDemo: string;
    favourites: string;
    getInTouch: string;
    allBuyHomes: string;
    singleFamilyHomes: string;
    luxuryVillas: string;
    apartmentsCondos: string;
    townhouses: string;
    vacationHomes: string;
    officeSpaces: string;
    retailSpaces: string;
    investmentEstates: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    modeBuy: string;
    modeRent: string;
    modeSell: string;
    locationLabel: string;
    locationPlaceholder: string;
    typeLabel: string;
    allTypes: string;
    minPriceLabel: string;
    maxPriceLabel: string;
    bedsLabel: string;
    bathsLabel: string;
    any: string;
    exploreBtn: string;
    sellCtaHint: string;
    startValuationBtn: string;
    featuredCardKicker: string;
    featuredCardTitle: string;
    featuredCardLocation: string;
    featuredCardPrice: string;
    viewResidence: string;
  };
  studio3d: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    badgeNote: string;
    explodedLabel: string;
    materialLabel: string;
    lightingLabel: string;
    cameraLabel: string;
    floorplanMode: string;
    exteriorMode: string;
    hideControls: string;
    showControls: string;
    matLimestone: string;
    matObsidian: string;
    matTravertine: string;
    lightSunset: string;
    lightTwilight: string;
    lightDaylight: string;
    camHero: string;
    camAerial: string;
    camPoolside: string;
    camPlan: string;
    dragHint: string;
    fallbackTitle: string;
    fallbackBody: string;
  };
  categories: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreBtn: string;
    listingsLabel: string;
  };
  listings: {
    kicker: string;
    title: string;
    subtitle: string;
    demoNotice: string;
    viewAllBtn: string;
    forSale: string;
    forRent: string;
    perMonth: string;
    beds: string;
    baths: string;
    sqft: string;
    viewDetails: string;
    saveFavourite: string;
    removeFavourite: string;
    showingCount: string;
    noResultsTitle: string;
    noResultsBody: string;
    resetFilters: string;
  };
  filters: {
    heading: string;
    searchPlaceholder: string;
    statusLabel: string;
    allStatuses: string;
    propertyType: string;
    minPrice: string;
    maxPrice: string;
    bedrooms: string;
    bathrooms: string;
    minSqft: string;
    garageSpaces: string;
    yearBuilt: string;
    featuresLabel: string;
    applyBtn: string;
    clearBtn: string;
    sortByLabel: string;
    sortPopular: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortNewest: string;
    featureNames: Record<PropertyFeature, string>;
  };
  detail: {
    backToListings: string;
    demoListingNotice: string;
    overviewTitle: string;
    specsTitle: string;
    yearBuilt: string;
    lotSize: string;
    architecture: string;
    garage: string;
    featuresTitle: string;
    amenitiesTitle: string;
    tourTitle: string;
    tourSubtitle: string;
    mapTitle: string;
    mapPlaceholderNote: string;
    mapAddressLabel: string;
    scheduleVisitBtn: string;
    contactAgentBtn: string;
    shareBtn: string;
    linkCopied: string;
    similarTitle: string;
    visitModalTitle: string;
    visitModalSubtitle: string;
    visitorName: string;
    visitorEmail: string;
    visitorPhone: string;
    preferredDate: string;
    preferredTime: string;
    visitNotes: string;
    confirmVisitBtn: string;
    savingVisitBtn: string;
    visitSuccess: string;
  };
  commercial: {
    kicker: string;
    title: string;
    subtitle: string;
    filterLocation: string;
    filterMaxPrice: string;
    filterMinSqft: string;
    allLocations: string;
    avgCapRate: string;
    viewAsset: string;
    exploreCommercial: string;
  };
  sell: {
    kicker: string;
    title: string;
    subtitle: string;
    valuationTab: string;
    listPropertyTab: string;
    valuationTitle: string;
    valuationDesc: string;
    valuationDisclaimer: string;
    cityLabel: string;
    sqftLabel: string;
    bedsLabel: string;
    conditionLabel: string;
    condTurnkey: string;
    condRenovated: string;
    condCustom: string;
    calculateValueBtn: string;
    estimatedRange: string;
    listTitle: string;
    addressLabel: string;
    addressPlaceholder: string;
    askingPriceLabel: string;
    askingPricePlaceholder: string;
    propertyTypeLabel: string;
    uploadPhotosLabel: string;
    uploadHint: string;
    sellerName: string;
    sellerEmail: string;
    sellerPhone: string;
    sellerNotes: string;
    submitListingBtn: string;
    submitListingSuccess: string;
  };
  agents: {
    kicker: string;
    title: string;
    subtitle: string;
    demoDisclaimer: string;
    yearsExp: string;
    closedVolume: string;
    areasServed: string;
    viewProfile: string;
    contactAgent: string;
    languagesLabel: string;
    closeModal: string;
  };
  mortgage: {
    kicker: string;
    title: string;
    subtitle: string;
    propertyPrice: string;
    downPayment: string;
    interestRate: string;
    loanTerm: string;
    yearsUnit: string;
    monthlyPayment: string;
    loanAmount: string;
    totalInterest: string;
    totalPayment: string;
    principalShare: string;
    interestShare: string;
    disclaimer: string;
  };
  testimonials: {
    kicker: string;
    title: string;
    subtitle: string;
    sampleNotice: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    body1: string;
    body2: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    fullName: string;
    email: string;
    phone: string;
    preferredLang: string;
    interestedIn: string;
    preferredLocation: string;
    budget: string;
    message: string;
    submitBtn: string;
    optBuying: string;
    optRenting: string;
    optSelling: string;
    optCommercial: string;
    optLuxury: string;
    optGeneral: string;
    errRequired: string;
    errEmail: string;
    errPhone: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
  };
  favouritesDrawer: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    browseBtn: string;
    clearAll: string;
  };
  authModal: {
    signInTab: string;
    signUpTab: string;
    demoNote: string;
    nameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    signInBtn: string;
    signUpBtn: string;
    signOutBtn: string;
    welcomeBack: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    categoriesTitle: string;
    contactTitle: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    addressPlaceholder: string;
    followUs: string;
    privacy: string;
    terms: string;
    cookies: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      title: 'SWATI PROPERTIES | Luxury 3D Real Estate Across the United States',
      description:
        'Find Your Dream Property. Experience Luxury Living. Explore curated luxury homes, penthouses, commercial estates, and interactive 3D architecture across the USA.',
    },
    brand: {
      name: 'SWATI PROPERTIES',
      tagline: 'Find Your Dream Property. Experience Luxury Living.',
      demoBanner: 'Interactive USA Showcase · Sample Demo Listings & Profiles',
    },
    nav: {
      home: 'Home',
      buy: 'Buy Property',
      rent: 'Rent Property',
      sell: 'Sell Property',
      commercial: 'Commercial',
      luxuryHomes: 'Luxury Homes',
      newDevelopments: 'New Developments',
      about: 'About Us',
      contact: 'Contact Us',
      searchProperty: 'Search Property',
      loginSignUp: 'Login / Sign Up',
      accountDemo: 'Client Demo',
      favourites: 'Favourites',
      getInTouch: 'Get In Touch',
      allBuyHomes: 'All Homes for Sale',
      singleFamilyHomes: 'Single Family Homes',
      luxuryVillas: 'Luxury Villas',
      apartmentsCondos: 'Apartments & Condos',
      townhouses: 'Townhouses',
      vacationHomes: 'Vacation Homes',
      officeSpaces: 'Office Spaces',
      retailSpaces: 'Retail & Hotels',
      investmentEstates: 'Investment Properties',
    },
    hero: {
      headline: 'Discover Exceptional Properties. Experience Extraordinary Living.',
      subtitle:
        'Explore premium homes, luxury estates and investment opportunities across the United States.',
      modeBuy: 'Buy',
      modeRent: 'Rent',
      modeSell: 'Sell',
      locationLabel: 'Location / City / ZIP',
      locationPlaceholder: 'Beverly Hills, Miami, 10013...',
      typeLabel: 'Property Type',
      allTypes: 'All Property Types',
      minPriceLabel: 'Min Price',
      maxPriceLabel: 'Max Price',
      bedsLabel: 'Bedrooms',
      bathsLabel: 'Bathrooms',
      any: 'Any',
      exploreBtn: 'Explore Properties',
      sellCtaHint:
        'Receive a curated valuation estimate or submit your residence for private representation.',
      startValuationBtn: 'Get Property Valuation',
      featuredCardKicker: 'Signature Residence · Demo Listing',
      featuredCardTitle: 'The Bel Air Glass Pavilion',
      featuredCardLocation: 'Beverly Hills, California',
      featuredCardPrice: '$14,850,000',
      viewResidence: 'View Details',
    },
    studio3d: {
      sectionKicker: 'Interactive 3D Architecture',
      sectionTitle: 'Inspect Every Plane, Material & Cantilever in 3D',
      sectionSubtitle:
        'Orbit freely around our signature pavilion model, separate structural layers with the exploded architectural slider, shift sunlight from golden hour to twilight, or inspect the top-down floor plan.',
      badgeNote: 'Real-Time WebGL Pavilion · Drag to Orbit · Scroll to Zoom',
      explodedLabel: 'Exploded View',
      materialLabel: 'Facade Finish',
      lightingLabel: 'Lighting',
      cameraLabel: 'Camera',
      floorplanMode: 'Floor Plan',
      exteriorMode: 'Exterior 3D',
      hideControls: 'Hide Controls',
      showControls: 'Show Controls',
      matLimestone: 'Limestone & Gold',
      matObsidian: 'Obsidian & Walnut',
      matTravertine: 'Travertine & Bronze',
      lightSunset: 'Golden Sunset',
      lightTwilight: 'Twilight',
      lightDaylight: 'Daylight',
      camHero: 'Hero',
      camAerial: 'Aerial',
      camPoolside: 'Poolside',
      camPlan: 'Top Plan',
      dragHint: 'Drag to orbit · Scroll to zoom',
      fallbackTitle: 'Architectural Preview Mode',
      fallbackBody:
        'Hardware 3D acceleration is unavailable or reduced motion is active. Showing high-resolution architectural photography.',
    },
    categories: {
      kicker: 'Curated Portfolio Classes',
      title: 'Explore Ten Distinct Real Estate Categories',
      subtitle:
        'From private coastal villas and architectural single-family estates to Class-A urban office towers across premier American markets.',
      exploreBtn: 'Explore Properties',
      listingsLabel: 'Sample Listings',
    },
    listings: {
      kicker: 'Featured USA Collection',
      title: 'Curated Residences & Investment Estates',
      subtitle:
        'Browse refined properties across Beverly Hills, Miami, Manhattan, Austin, Dallas, and Orlando with interactive filtering.',
      demoNotice:
        'Fictional demo listings for interactive demonstration only — properties shown are illustrative samples and not active market offerings.',
      viewAllBtn: 'View All Properties',
      forSale: 'For Sale',
      forRent: 'For Rent',
      perMonth: '/mo',
      beds: 'Beds',
      baths: 'Baths',
      sqft: 'Sq Ft',
      viewDetails: 'View Details',
      saveFavourite: 'Save to favourites',
      removeFavourite: 'Remove from favourites',
      showingCount: 'Showing',
      noResultsTitle: 'No Matching Properties Found',
      noResultsBody:
        'Adjust your price ceiling, bedroom count, or selected amenities to view more sample residences.',
      resetFilters: 'Clear All Filters',
    },
    filters: {
      heading: 'Advanced Property Search & Filters',
      searchPlaceholder: 'City, state, ZIP code, or title...',
      statusLabel: 'Listing Status',
      allStatuses: 'All Statuses',
      propertyType: 'Property Type',
      minPrice: 'Min Price (USD)',
      maxPrice: 'Max Price (USD)',
      bedrooms: 'Min Bedrooms',
      bathrooms: 'Min Bathrooms',
      minSqft: 'Min Sq Ft',
      garageSpaces: 'Min Garage',
      yearBuilt: 'Built After Year',
      featuresLabel: 'Property Features & Amenities',
      applyBtn: 'Apply Filters',
      clearBtn: 'Clear All',
      sortByLabel: 'Sort By',
      sortPopular: 'Most Popular',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortNewest: 'Newest',
      featureNames: {
        'Swimming Pool': 'Swimming Pool',
        Garden: 'Garden',
        'Smart Home': 'Smart Home',
        Waterfront: 'Waterfront',
        'Mountain View': 'Mountain View',
        Furnished: 'Furnished',
        'Pet Friendly': 'Pet Friendly',
        Parking: 'Parking',
        'New Construction': 'New Construction',
      },
    },
    detail: {
      backToListings: 'Back to Properties',
      demoListingNotice:
        'Fictional Demo Property: Specifications, address, and pricing are illustrative sample data.',
      overviewTitle: 'Architectural Overview',
      specsTitle: 'Property Specifications',
      yearBuilt: 'Year Built',
      lotSize: 'Lot Area',
      architecture: 'Architectural Style',
      garage: 'Garage Spaces',
      featuresTitle: 'Key Features',
      amenitiesTitle: 'Estate Amenities',
      tourTitle: '3D Virtual Architectural Tour & Floor Plan',
      tourSubtitle:
        'Explore the spatial proportions, structural layers, and top-down floor plan for this residence.',
      mapTitle: 'Location & Neighborhood Context',
      mapPlaceholderNote:
        'Illustrative Map Placeholder — Fictional demo coordinates shown for layout preview.',
      mapAddressLabel: 'Demo Address',
      scheduleVisitBtn: 'Schedule a Visit',
      contactAgentBtn: 'Contact Property Agent',
      shareBtn: 'Share Property',
      linkCopied: 'Property link copied to clipboard',
      similarTitle: 'Similar Properties',
      visitModalTitle: 'Schedule a Private Tour',
      visitModalSubtitle: 'Enter your contact details and preferred time to save your booking.',
      visitorName: 'Full Name',
      visitorEmail: 'Email Address',
      visitorPhone: 'Phone Number',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      visitNotes: 'Additional Notes',
      confirmVisitBtn: 'Confirm Appointment Booking',
      savingVisitBtn: 'Saving Appointment...',
      visitSuccess:
        'Your visit booking appointment has been saved to our Supabase database. An advisor will follow up using your contact details.',
    },
    commercial: {
      kicker: 'Commercial Real Estate Division',
      title: 'Institutional Office, Retail & Industrial Assets',
      subtitle:
        'Strategic commercial acquisitions, corporate headquarters, hospitality portfolios, and net-lease developments across high-growth US corridors.',
      filterLocation: 'Market Location',
      filterMaxPrice: 'Max Investment',
      filterMinSqft: 'Minimum Area',
      allLocations: 'All US Markets',
      avgCapRate: 'Target Cap Rate',
      viewAsset: 'Inspect Asset',
      exploreCommercial: 'Explore Commercial Portfolio',
    },
    sell: {
      kicker: 'Private Seller Advisory',
      title: 'Position Your Property for Discerning Buyers',
      subtitle:
        'Combine bespoke architectural presentation, interactive 3D modeling, and targeted national buyer outreach.',
      valuationTab: 'Get Property Valuation',
      listPropertyTab: 'List Your Property',
      valuationTitle: 'Instant Architectural Valuation Estimate',
      valuationDesc:
        'Estimate a fictional indicative market range based on city tier, interior square footage, and finish quality.',
      valuationDisclaimer:
        'Illustrative estimate only — not an appraisal or binding offer.',
      cityLabel: 'US Market City',
      sqftLabel: 'Interior Living Area (Sq Ft)',
      bedsLabel: 'Bedrooms',
      conditionLabel: 'Architectural Condition',
      condTurnkey: 'Modern Turnkey',
      condRenovated: 'Designer Renovated',
      condCustom: 'Bespoke New Estate',
      calculateValueBtn: 'Calculate Estimate',
      estimatedRange: 'Estimated Indicative Range',
      listTitle: 'Submit Property Details',
      addressLabel: 'Property Address',
      addressPlaceholder: '1420 Sunset Crest Blvd, Beverly Hills, CA 90210',
      askingPriceLabel: 'Target Asking Price (USD)',
      askingPricePlaceholder: '4,500,000',
      propertyTypeLabel: 'Property Category',
      uploadPhotosLabel: 'Upload Property Photos (Local Preview)',
      uploadHint: 'Select JPEG or PNG files to preview locally in your browser',
      sellerName: 'Owner Full Name',
      sellerEmail: 'Email Address',
      sellerPhone: 'Phone Number',
      sellerNotes: 'Property Highlights & Timeline',
      submitListingBtn: 'Submit Listing Inquiry',
      submitListingSuccess:
        'Your property listing details have been saved to our Supabase database.',
    },
    agents: {
      kicker: 'Advisory Team',
      title: 'Dedicated Real Estate Advisors',
      subtitle:
        'Experienced luxury residential and commercial specialists guiding acquisitions across major United States markets.',
      demoDisclaimer: 'Fictional sample agent profiles for demonstration purposes.',
      yearsExp: 'Years Experience',
      closedVolume: 'Sample Volume',
      areasServed: 'Markets Served',
      viewProfile: 'View Profile',
      contactAgent: 'Contact Agent',
      languagesLabel: 'Languages',
      closeModal: 'Close Profile',
    },
    mortgage: {
      kicker: 'Financial Planning Tool',
      title: 'Interactive Mortgage Calculator',
      subtitle:
        'Model monthly principal and interest scenarios in USD across custom down payments, rates, and loan terms.',
      propertyPrice: 'Property Price',
      downPayment: 'Down Payment',
      interestRate: 'Annual Interest Rate',
      loanTerm: 'Loan Duration',
      yearsUnit: 'Years',
      monthlyPayment: 'Estimated Monthly Payment',
      loanAmount: 'Loan Amount',
      totalInterest: 'Total Interest',
      totalPayment: 'Total Payment',
      principalShare: 'Principal',
      interestShare: 'Interest',
      disclaimer:
        'Results are mathematical estimates for planning purposes only and do not constitute a loan offer, commitment, or financial advice.',
    },
    testimonials: {
      kicker: 'Client Perspectives',
      title: 'Trusted Across Coast-to-Coast Transactions',
      subtitle:
        'Read how buyers, sellers, and institutional investors evaluate the SWATI PROPERTIES experience.',
      sampleNotice: 'Sample demo testimonials shown until verified client reviews are supplied.',
    },
    about: {
      kicker: 'About SWATI PROPERTIES',
      title: 'Architectural Precision Meets American Real Estate',
      lead: 'SWATI PROPERTIES brings interactive 3D spatial visualization, bilingual English and Hindi advisory, and disciplined market curation to high-value US real estate.',
      body1:
        'Whether acquiring a waterfront residence in Miami, a skyline penthouse in Manhattan, or a Class-A commercial asset in Dallas, our platform replaces guesswork with transparent architectural insight.',
      body2:
        'Every touchpoint is crafted for clarity—combining tactile 3D modeling, verified specifications, and personalized advisory support.',
      pillar1Title: '01. Spatial 3D Clarity',
      pillar1Desc:
        'Inspect structural massing, lighting orientation, and floor plans before stepping onto the property.',
      pillar2Title: '02. National US Reach',
      pillar2Desc:
        'Curated coverage across California, Florida, New York, and Texas luxury and commercial corridors.',
      pillar3Title: '03. Bilingual Advisory',
      pillar3Desc:
        'Seamless service in both English and Hindi for domestic and global families investing in the US.',
    },
    contact: {
      kicker: 'Private Consultation',
      title: 'Connect With SWATI PROPERTIES',
      subtitle:
        'Share your acquisition criteria, rental timeline, or commercial mandate below.',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      preferredLang: 'Preferred Language',
      interestedIn: 'Interested In',
      preferredLocation: 'Preferred Location',
      budget: 'Target Budget (USD)',
      message: 'Message',
      submitBtn: 'Send Inquiry',
      optBuying: 'Buying',
      optRenting: 'Renting',
      optSelling: 'Selling',
      optCommercial: 'Commercial Investment',
      optLuxury: 'Luxury Property',
      optGeneral: 'General Inquiry',
      errRequired: 'Please complete all required fields.',
      errEmail: 'Please enter a valid email address.',
      errPhone: 'Please enter a valid phone number (at least 7 digits).',
      successTitle: 'Inquiry Saved Successfully',
      successBody:
        'Thank you for reaching out. Your inquiry details have been saved securely to our Supabase database.',
      sendAnother: 'Send Another Inquiry',
    },
    favouritesDrawer: {
      title: 'Saved Favourite Properties',
      subtitle: 'Your curated shortlist stored locally in this browser.',
      emptyTitle: 'No Favourites Saved Yet',
      emptyBody: 'Tap the heart icon on any residence or commercial listing to shortlist it here.',
      browseBtn: 'Explore Listings',
      clearAll: 'Clear Shortlist',
    },
    authModal: {
      signInTab: 'Login',
      signUpTab: 'Sign Up',
      demoNote: 'Client portal demo — stores session locally in your browser without a backend server.',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      signInBtn: 'Sign In to Demo Portal',
      signUpBtn: 'Create Demo Account',
      signOutBtn: 'Sign Out',
      welcomeBack: 'Signed in as',
    },
    footer: {
      description:
        'Find Your Dream Property. Experience Luxury Living. Curated residential and commercial real estate showcase across the United States.',
      quickLinks: 'Quick Links',
      categoriesTitle: 'Property Categories',
      contactTitle: 'Contact Information',
      emailPlaceholder: 'advisory@swatiproperties-demo.example',
      phonePlaceholder: '+1 (555) 019-2840 (Demo)',
      addressPlaceholder: '450 Lexington Gallery, Suite 1800, New York, NY (Demo Address)',
      followUs: 'Follow Us',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cookies: 'Cookie Policy',
      copyright: '© 2026 SWATI PROPERTIES. Illustrative Real Estate Platform Demo.',
    },
  },
  hi: {
    meta: {
      title: 'SWATI PROPERTIES | संयुक्त राज्य अमेरिका में लक्ज़री 3D रियल एस्टेट',
      description:
        'अपने सपनों की प्रॉपर्टी खोजें। लक्ज़री जीवन का अनुभव करें। अमेरिका भर में प्रीमियम घरों, पेंटहाउस और कमर्शियल प्रॉपर्टी का 3D अनुभव करें।',
    },
    brand: {
      name: 'SWATI PROPERTIES',
      tagline: 'अपने सपनों की प्रॉपर्टी खोजें। लक्ज़री जीवन का अनुभव करें।',
      demoBanner: 'इंटरैक्टिव यूएसए शोकेस · नमूना डेमो लिस्टिंग और प्रोफाइल',
    },
    nav: {
      home: 'होम',
      buy: 'प्रॉपर्टी खरीदें',
      rent: 'प्रॉपर्टी किराए पर लें',
      sell: 'प्रॉपर्टी बेचें',
      commercial: 'कमर्शियल प्रॉपर्टी',
      luxuryHomes: 'लक्ज़री घर',
      newDevelopments: 'नए प्रोजेक्ट्स',
      about: 'हमारे बारे में',
      contact: 'संपर्क करें',
      searchProperty: 'प्रॉपर्टी खोजें',
      loginSignUp: 'लॉगिन / साइन अप',
      accountDemo: 'क्लाइंट डेमो',
      favourites: 'पसंदीदा प्रॉपर्टी',
      getInTouch: 'संपर्क करें',
      allBuyHomes: 'बिक्री के लिए सभी घर',
      singleFamilyHomes: 'सिंगल फैमिली होम्स',
      luxuryVillas: 'लक्ज़री विला',
      apartmentsCondos: 'अपार्टमेंट और कॉन्डो',
      townhouses: 'टाउनहाउस',
      vacationHomes: 'वेकेशन होम्स',
      officeSpaces: 'ऑफिस स्पेस',
      retailSpaces: 'रिटेल और होटल',
      investmentEstates: 'इन्वेस्टमेंट प्रॉपर्टी',
    },
    hero: {
      headline: 'असाधारण प्रॉपर्टी खोजें। भव्य जीवनशैली का अनुभव करें।',
      subtitle:
        'संयुक्त राज्य अमेरिका में प्रीमियम घर, लक्ज़री एस्टेट और निवेश के बेहतरीन अवसर देखें।',
      modeBuy: 'खरीदें',
      modeRent: 'किराए पर लें',
      modeSell: 'बेचें',
      locationLabel: 'स्थान / शहर / ZIP कोड',
      locationPlaceholder: 'बेवर्ली हिल्स, मियामी, 10013...',
      typeLabel: 'प्रॉपर्टी का प्रकार',
      allTypes: 'सभी प्रकार की प्रॉपर्टी',
      minPriceLabel: 'न्यूनतम कीमत',
      maxPriceLabel: 'अधिकतम कीमत',
      bedsLabel: 'बेडरूम',
      bathsLabel: 'बाथरूम',
      any: 'कोई भी',
      exploreBtn: 'प्रॉपर्टी देखें',
      sellCtaHint:
        'अपनी प्रॉपर्टी का अनुमानित मूल्यांकन प्राप्त करें या निजी बिक्री परामर्श के लिए सबमिट करें।',
      startValuationBtn: 'प्रॉपर्टी मूल्यांकन प्राप्त करें',
      featuredCardKicker: 'सिग्नेचर निवास · डेमो लिस्टिंग',
      featuredCardTitle: 'द बेल एयर ग्लास पैवेलियन',
      featuredCardLocation: 'बेवर्ली हिल्स, कैलिफोर्निया',
      featuredCardPrice: '$14,850,000',
      viewResidence: 'पूरी जानकारी देखें',
    },
    studio3d: {
      sectionKicker: 'इंटरैक्टिव 3D आर्किटेक्चर',
      sectionTitle: '3D में हर स्तर, सामग्री और संरचना का निरीक्षण करें',
      sectionSubtitle:
        'हमारे आधुनिक विला मॉडल को चारों ओर घुमाकर देखें, एक्सप्लोडेड व्यू स्लाइडर से संरचना की परतें अलग करें, सूर्य के प्रकाश को बदलें या फ्लोर प्लान मोड देखें।',
      badgeNote: 'रियल-टाइम WebGL मॉडल · घुमाने के लिए ड्रैग करें · ज़ूम करें',
      explodedLabel: 'एक्सप्लोडेड व्यू',
      materialLabel: 'बाहरी फिनिश',
      lightingLabel: 'रोशनी',
      cameraLabel: 'कैमरा',
      floorplanMode: 'फ्लोर प्लान',
      exteriorMode: 'बाहरी 3D',
      hideControls: 'कंट्रोल छुपाएं',
      showControls: 'कंट्रोल दिखाएं',
      matLimestone: 'लाइमस्टोन और गोल्ड',
      matObsidian: 'ओब्सीडियन और वॉलनट',
      matTravertine: 'ट्रैवर्टीन और ब्रॉन्ज़',
      lightSunset: 'गोल्डन सूर्यास्त',
      lightTwilight: 'गोधूलि शाम',
      lightDaylight: 'दिन का उजाला',
      camHero: 'मुख्य दृश्य',
      camAerial: 'एerial व्यू',
      camPoolside: 'पूल साइड',
      camPlan: 'टॉप प्लान',
      dragHint: 'घुमाने के लिए ड्रैग करें · ज़ूम के लिए स्क्रॉल करें',
      fallbackTitle: 'आर्किटेक्चरल प्रीव्यू मोड',
      fallbackBody:
        'हार्डवेयर 3D एक्सेलेरेशन उपलब्ध नहीं है या कम मोशन सक्रिय है। उच्च-रिज़ॉल्यूशन फोटोग्राफी दिखाई जा रही है।',
    },
    categories: {
      kicker: 'क्यूरेटेड पोर्टफोलियो श्रेणियाँ',
      title: 'दस प्रमुख रियल एस्टेट श्रेणियाँ देखें',
      subtitle:
        'समुद्र तटीय विला और आधुनिक पारिवारिक घरों से लेकर अमेरिका के प्रमुख शहरों के कमर्शियल ऑफिस टावर तक।',
      exploreBtn: 'प्रॉपर्टी देखें',
      listingsLabel: 'नमूना लिस्टिंग',
    },
    listings: {
      kicker: 'प्रमुख यूएसए कलेक्शन',
      title: 'चुनिंदा निवास और निवेश प्रॉपर्टी',
      subtitle:
        'बेवर्ली हिल्स, मियामी, मैनहट्टन, ऑस्टिन, डलास और ऑरलैंडो में इंटरैक्टिव फ़िल्टर के साथ प्रॉपर्टी खोजें।',
      demoNotice:
        'केवल प्रदर्शन के लिए काल्पनिक डेमो लिस्टिंग — दिखाई गई प्रॉपर्टी वास्तविक बिक्री प्रस्ताव नहीं हैं।',
      viewAllBtn: 'सभी प्रॉपर्टी देखें',
      forSale: 'बिक्री के लिए',
      forRent: 'किराए के लिए',
      perMonth: '/माह',
      beds: 'बेडरूम',
      baths: 'बाथरूम',
      sqft: 'वर्ग फुट',
      viewDetails: 'पूरी जानकारी देखें',
      saveFavourite: 'पसंदीदा में सहेजें',
      removeFavourite: 'पसंदीदा से हटाएं',
      showingCount: 'दिखाई जा रही हैं',
      noResultsTitle: 'कोई मिलती-जुलती प्रॉपर्टी नहीं मिली',
      noResultsBody:
        'अधिक नमूना प्रॉपर्टी देखने के लिए अपनी कीमत सीमा, बेडरूम संख्या या सुविधाएँ बदलें।',
      resetFilters: 'सभी फ़िल्टर साफ़ करें',
    },
    filters: {
      heading: 'उन्नत प्रॉपर्टी खोज और फ़िल्टर',
      searchPlaceholder: 'शहर, राज्य, ZIP कोड या नाम...',
      statusLabel: 'लिस्टिंग स्थिति',
      allStatuses: 'सभी स्थितियाँ',
      propertyType: 'प्रॉपर्टी प्रकार',
      minPrice: 'न्यूनतम कीमत (USD)',
      maxPrice: 'अधिकतम कीमत (USD)',
      bedrooms: 'न्यूनतम बेडरूम',
      bathrooms: 'न्यूनतम बाथरूम',
      minSqft: 'न्यूनतम क्षेत्रफल (Sq Ft)',
      garageSpaces: 'न्यूनतम गैरेज',
      yearBuilt: 'निर्माण वर्ष के बाद',
      featuresLabel: 'प्रॉपर्टी की विशेषताएँ और सुविधाएँ',
      applyBtn: 'फ़िल्टर लागू करें',
      clearBtn: 'सभी साफ़ करें',
      sortByLabel: 'क्रमबद्ध करें',
      sortPopular: 'सबसे लोकप्रिय',
      sortPriceAsc: 'कीमत: कम से अधिक',
      sortPriceDesc: 'कीमत: अधिक से कम',
      sortNewest: 'नवीनतम',
      featureNames: {
        'Swimming Pool': 'स्विमिंग पूल',
        Garden: 'गार्डन',
        'Smart Home': 'स्मार्ट होम',
        Waterfront: 'वॉटरफ्रंट',
        'Mountain View': 'माउंटेन व्यू',
        Furnished: 'फर्निश्ड',
        'Pet Friendly': 'पेट फ्रेंडली',
        Parking: 'पार्किंग',
        'New Construction': 'नया निर्माण',
      },
    },
    detail: {
      backToListings: 'प्रॉपर्टी सूची पर वापस जाएं',
      demoListingNotice:
        'काल्पनिक डेमो प्रॉपर्टी: विवरण, पता और कीमत केवल उदाहरण के लिए हैं।',
      overviewTitle: 'वास्तुकला विवरण',
      specsTitle: 'प्रॉपर्टी विनिर्देश',
      yearBuilt: 'निर्माण वर्ष',
      lotSize: 'प्लॉट क्षेत्रफल',
      architecture: 'वास्तुकला शैली',
      garage: 'गैरेज स्थान',
      featuresTitle: 'मुख्य विशेषताएँ',
      amenitiesTitle: 'एस्टेट सुविधाएँ',
      tourTitle: '3D वर्चुअल आर्किटेक्चरल टूर और फ्लोर प्लान',
      tourSubtitle:
        'इस निवास की संरचना, परतों और टॉप-डाउन फ्लोर प्लान का इंटरैक्टिव निरीक्षण करें।',
      mapTitle: 'स्थान और आस-पास का क्षेत्र',
      mapPlaceholderNote:
        'उदाहरण मानचित्र प्लेसहोल्डर — लेआउट प्रदर्शन के लिए काल्पनिक निर्देशांक।',
      mapAddressLabel: 'डेमो पता',
      scheduleVisitBtn: 'विजिट शेड्यूल करें',
      contactAgentBtn: 'एजेंट से संपर्क करें',
      shareBtn: 'प्रॉपर्टी शेयर करें',
      linkCopied: 'प्रॉपर्टी लिंक क्लिपबोर्ड पर कॉपी हो गया',
      similarTitle: 'समान प्रॉपर्टी',
      visitModalTitle: 'प्राइवेट विजिट शेड्यूल करें',
      visitModalSubtitle: 'अपॉइंटमेंट बुक करने के लिए अपना विवरण और पसंदीदा समय दर्ज करें।',
      visitorName: 'पूरा नाम',
      visitorEmail: 'ईमेल पता',
      visitorPhone: 'फ़ोन नंबर',
      preferredDate: 'पसंदीदा तारीख',
      preferredTime: 'पसंदीदा समय',
      visitNotes: 'अतिरिक्त जानकारी',
      confirmVisitBtn: 'अपॉइंटमेंट बुक करें',
      savingVisitBtn: 'अपॉइंटमेंट सहेजा जा रहा है...',
      visitSuccess:
        'आपकी विजिट बुकिंग का विवरण हमारे Supabase डेटाबेस में सफलतापूर्वक सहेजा गया है। हमारे सलाहकार आपसे संपर्क करेंगे।',
    },
    commercial: {
      kicker: 'कमर्शियल रियल एस्टेट विभाग',
      title: 'संस्थागत ऑफिस, रिटेल और इंडस्ट्रियल प्रॉपर्टी',
      subtitle:
        'अमेरिका के प्रमुख व्यापारिक केंद्रों में कॉर्पोरेट मुख्यालय, शॉपिंग सेंटर, होटल और निवेश योग्य कमर्शियल एसेट्स।',
      filterLocation: 'शहर / बाज़ार',
      filterMaxPrice: 'अधिकतम निवेश',
      filterMinSqft: 'न्यूनतम क्षेत्रफल',
      allLocations: 'सभी यूएस बाज़ार',
      avgCapRate: 'अनुमानित कैप रेट',
      viewAsset: 'विवरण देखें',
      exploreCommercial: 'कमर्शियल पोर्टफोलियो देखें',
    },
    sell: {
      kicker: 'निजी विक्रेता सलाहकार',
      title: 'अपनी प्रॉपर्टी को सही खरीदारों के सामने प्रस्तुत करें',
      subtitle:
        'प्रीमियम फोटोग्राफी, इंटरैक्टिव 3D मॉडलिंग और राष्ट्रीय खरीदार नेटवर्क के साथ बेहतर मूल्यांकन प्राप्त करें।',
      valuationTab: 'प्रॉपर्टी मूल्यांकन प्राप्त करें',
      listPropertyTab: 'अपनी प्रॉपर्टी लिस्ट करें',
      valuationTitle: 'तत्काल अनुमानित मूल्यांकन कैलकुलेटर',
      valuationDesc:
        'शहर, क्षेत्रफल और निर्माण गुणवत्ता के आधार पर अनुमानित बाज़ार मूल्य सीमा देखें।',
      valuationDisclaimer:
        'यह केवल अनुमानित उदाहरण है — कोई आधिकारिक मूल्यांकन या प्रस्ताव नहीं है।',
      cityLabel: 'अमेरिकी शहर',
      sqftLabel: 'आंतरिक क्षेत्रफल (Sq Ft)',
      bedsLabel: 'बेडरूम',
      conditionLabel: 'निर्माण की स्थिति',
      condTurnkey: 'आधुनिक तैयार घर',
      condRenovated: 'डिज़ाइनर नवीनीकृत',
      condCustom: 'नया कस्टम एस्टेट',
      calculateValueBtn: 'अनुमानित कीमत देखें',
      estimatedRange: 'अनुमानित मूल्य सीमा',
      listTitle: 'अपनी प्रॉपर्टी का विवरण सबमिट करें',
      addressLabel: 'प्रॉपर्टी का पता',
      addressPlaceholder: '1420 सनसेट क्रेस्ट Blvd, बेवर्ली हिल्स, CA 90210',
      askingPriceLabel: 'अपेक्षित कीमत (USD)',
      askingPricePlaceholder: '4,500,000',
      propertyTypeLabel: 'प्रॉपर्टी श्रेणी',
      uploadPhotosLabel: 'प्रॉपर्टी फ़ोटो अपलोड करें (स्थानीय प्रीव्यू)',
      uploadHint: 'ब्राउज़र में स्थानीय प्रीव्यू देखने के लिए JPEG या PNG फ़ाइलें चुनें',
      sellerName: 'मालिक का पूरा नाम',
      sellerEmail: 'ईमेल पता',
      sellerPhone: 'फ़ोन नंबर',
      sellerNotes: 'प्रॉपर्टी की मुख्य बातें',
      submitListingBtn: 'लिस्टिंग अनुरोध सबमिट करें',
      submitListingSuccess:
        'आपकी प्रॉपर्टी लिस्टिंग का विवरण हमारे Supabase डेटाबेस में सफलतापूर्वक सहेजा गया है।',
    },
    agents: {
      kicker: 'सलाहकार टीम',
      title: 'अनुभवी रियल एस्टेट विशेषज्ञ',
      subtitle:
        'अमेरिका के प्रमुख शहरों में लक्ज़री आवासीय और कमर्शियल सौदों का मार्गदर्शन करने वाले विशेषज्ञ।',
      demoDisclaimer: 'प्रदर्शन के लिए काल्पनिक नमूना एजेंट प्रोफाइल।',
      yearsExp: 'वर्षों का अनुभव',
      closedVolume: 'नमूना वॉल्यूम',
      areasServed: 'सेवा क्षेत्र',
      viewProfile: 'प्रोफाइल देखें',
      contactAgent: 'एजेंट से संपर्क करें',
      languagesLabel: 'भाषाएँ',
      closeModal: 'प्रोफाइल बंद करें',
    },
    mortgage: {
      kicker: 'वित्तीय योजना उपकरण',
      title: 'इंटरैक्टिव मॉर्गेज कैलकुलेटर',
      subtitle:
        'डाउन पेमेंट, ब्याज दर और ऋण अवधि के अनुसार USD में मासिक किस्त का अनुमान लगाएं।',
      propertyPrice: 'प्रॉपर्टी की कीमत',
      downPayment: 'डाउन पेमेंट',
      interestRate: 'वार्षिक ब्याज दर',
      loanTerm: 'लोन की अवधि',
      yearsUnit: 'वर्ष',
      monthlyPayment: 'अनुमानित मासिक किस्त',
      loanAmount: 'लोन राशि',
      totalInterest: 'कुल ब्याज',
      totalPayment: 'कुल भुगतान',
      principalShare: 'मूलधन',
      interestShare: 'ब्याज',
      disclaimer:
        'यह परिणाम केवल अनुमान हैं और किसी बैंक या वित्तीय संस्थान की ओर से लोन ऑफर नहीं हैं।',
    },
    testimonials: {
      kicker: 'ग्राहक अनुभव',
      title: 'ग्राहकों का विश्वास और अनुभव',
      subtitle:
        'जानिए खरीदार, विक्रेता और निवेशक SWATI PROPERTIES के अनुभव के बारे में क्या कहते हैं।',
      sampleNotice:
        'वास्तविक ग्राहक समीक्षाएं उपलब्ध होने तक नमूना डेमो समीक्षाएं दिखाई जा रही हैं।',
    },
    about: {
      kicker: 'SWATI PROPERTIES के बारे में',
      title: 'आर्किटेक्चरल सटीकता और अमेरिकी रियल एस्टेट विशेषज्ञता',
      lead: 'SWATI PROPERTIES उच्च-मूल्य अमेरिकी रियल एस्टेट में इंटरैक्टिव 3D विज़ुअलाइज़ेशन, अंग्रेजी व हिन्दी परामर्श और पारदर्शी चयन लाता है।',
      body1:
        'चाहे मियामी में वॉटरफ्रंट विला खरीदना हो, मैनहट्टन में पेंटहाउस या डलास में कमर्शियल टावर, हमारा प्लेटफॉर्म स्पष्ट डेटा और 3D अनुभव प्रदान करता है।',
      body2:
        'प्रत्येक विवरण को आधुनिक तकनीक और व्यक्तिगत सेवा के संगम से तैयार किया गया है।',
      pillar1Title: '01. 3D स्पष्टता',
      pillar1Desc:
        'साइट विजिट से पहले ही संरचना, रोशनी और फ्लोर प्लान का गहराई से निरीक्षण करें।',
      pillar2Title: '02. राष्ट्रीय यूएस नेटवर्क',
      pillar2Desc:
        'कैलिफोर्निया, फ्लोरिडा, न्यूयॉर्क और टेक्सास के प्रमुख बाजारों में चुनिंदा पोर्टफोलियो।',
      pillar3Title: '03. द्विभाषी परामर्श',
      pillar3Desc:
        'अमेरिका में निवेश करने वाले परिवारों के लिए अंग्रेजी और हिन्दी दोनों में सहज सेवा।',
    },
    contact: {
      kicker: 'व्यक्तिगत परामर्श',
      title: 'SWATI PROPERTIES से संपर्क करें',
      subtitle:
        'अपनी प्रॉपर्टी आवश्यकता, बजट या परामर्श अनुरोध नीचे साझा करें।',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फ़ोन नंबर',
      preferredLang: 'पसंदीदा भाषा',
      interestedIn: 'रुचि का विषय',
      preferredLocation: 'पसंदीदा स्थान',
      budget: 'अनुमानित बजट (USD)',
      message: 'संदेश',
      submitBtn: 'संदेश भेजें',
      optBuying: 'प्रॉपर्टी खरीदना',
      optRenting: 'किराए पर लेना',
      optSelling: 'प्रॉपर्टी बेचना',
      optCommercial: 'कमर्शियल निवेश',
      optLuxury: 'लक्ज़री प्रॉपर्टी',
      optGeneral: 'सामान्य पूछताछ',
      errRequired: 'कृपया सभी आवश्यक फ़ील्ड भरें।',
      errEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      errPhone: 'कृपया एक मान्य फ़ोन नंबर दर्ज करें (कम से कम 7 अंक)।',
      successTitle: 'संदेश सफलतापूर्वक सहेजा गया',
      successBody:
        'संपर्क करने के लिए धन्यवाद। आपका विवरण हमारे Supabase डेटाबेस में सुरक्षित रूप से सहेजा गया है।',
      sendAnother: 'एक और संदेश भेजें',
    },
    favouritesDrawer: {
      title: 'पसंदीदा प्रॉपर्टी सूची',
      subtitle: 'आपकी चुनिंदा प्रॉपर्टी आपके ब्राउज़र में सहेजी गई हैं।',
      emptyTitle: 'अभी कोई पसंदीदा प्रॉपर्टी नहीं है',
      emptyBody: 'किसी भी प्रॉपर्टी को यहाँ सहेजने के लिए हार्ट आइकन पर क्लिक करें।',
      browseBtn: 'प्रॉपर्टी देखें',
      clearAll: 'सूची साफ़ करें',
    },
    authModal: {
      signInTab: 'लॉगिन',
      signUpTab: 'साइन अप',
      demoNote: 'क्लाइंट पोर्टल डेमो — बिना किसी सर्वर के केवल ब्राउज़र में सत्र सहेजता है।',
      nameLabel: 'पूरा नाम',
      emailLabel: 'ईमेल पता',
      passwordLabel: 'पासवर्ड',
      signInBtn: 'डेमो पोर्टल में लॉगिन करें',
      signUpBtn: 'डेमो अकाउंट बनाएं',
      signOutBtn: 'लॉग आउट करें',
      welcomeBack: 'लॉगिन उपयोगकर्ता',
    },
    footer: {
      description:
        'अपने सपनों की प्रॉपर्टी खोजें। लक्ज़री जीवन का अनुभव करें। संयुक्त राज्य अमेरिका में प्रीमियम आवासीय और कमर्शियल रियल एस्टेट शोकेस।',
      quickLinks: 'त्वरित लिंक',
      categoriesTitle: 'प्रॉपर्टी श्रेणियाँ',
      contactTitle: 'संपर्क जानकारी',
      emailPlaceholder: 'advisory@swatiproperties-demo.example',
      phonePlaceholder: '+1 (555) 019-2840 (डेमो)',
      addressPlaceholder: '450 लेक्सिंगटन गैलरी, सुइट 1800, न्यूयॉर्क, NY (डेमो पता)',
      followUs: 'हमसे जुड़ें',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम और शर्तें',
      cookies: 'कुकी नीति',
      copyright: '© 2026 SWATI PROPERTIES. उदाहरण रियल एस्टेट प्लेटफॉर्म डेमो।',
    },
  },
};
