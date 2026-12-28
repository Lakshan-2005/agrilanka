export const seasonTranslations = {
  en: {
    tagline: 'AGRICULTURAL INTELLIGENCE',
    heading: 'Seasonal Intelligence',
    description: "Explore Sri Lanka's agricultural seasons, cultivation periods and annual calendar.",
    refresh: 'Refresh Data',
    loading: 'Loading agricultural seasons...',
    error: 'Unable to load seasons',
    errorDescription: 'Seasonal information is currently unavailable.',
    retry: 'Try Again',
    totalSeasons: 'Total Seasons',
    mahaSeasons: 'Maha Seasons',
    yalaSeasons: 'Yala Seasons',
    activeSeasons: 'Active Seasons',
    currentSeason: 'CURRENT AGRICULTURAL SEASON',
    progress: 'Season Progress',
    elapsed: (count: number, total: number) =>
      `${count} of ${total} days elapsed`,
    noActive: 'No active agricultural season',
    noActiveDescription: "No season in the available API records covers today's date.",
    explorer: 'Explore Agricultural Seasons',
    explorerDescription: 'Search, filter and compare seasonal records.',
    search: 'Search seasons',
    searchPlaceholder: 'Search by season name, code or year...',
    seasonType: 'Season type',
    allTypes: 'All Season Types',
    maha: 'Maha',
    yala: 'Yala',
    status: 'Season status',
    allStatuses: 'All Statuses',
    active: 'Active',
    upcoming: 'Upcoming',
    completed: 'Completed',
    year: 'Starting year',
    allYears: 'All Years',
    sort: 'Sort seasons',
    latest: 'Latest Year First',
    oldest: 'Oldest Year First',
    found: (count: number) => `${count} seasons found`,
    reset: 'Reset Filters',
    empty: 'No seasons found',
    emptyDescription: 'Try changing your search or filters.',
    previous: 'Previous page',
    next: 'Next page',
    page: (current: number, total: number) =>
      `Page ${current} of ${total}`,
    source: 'Official Agricultural Data',
    sourceDescription: 'Season records are retrieved from the Department of Agriculture, Sri Lanka, through the CROPIX API. Active season status and progress are calculated using the supplied start and end dates. These records are not crop-specific planting recommendations.',
    visitPortal: 'Visit Official API Portal',
    agriculturalSeason: 'Agricultural Season',
    startDate: 'Start Date',
    endDate: 'End Date',
    duration: 'Season Duration',
    days: 'days',
    calendar: 'Agricultural Calendar',
    calendarDescription: 'Explore annual cultivation seasons',
    previousYear: 'Previous year',
    nextYear: 'Next year',
    noCalendar: (year: number) =>
      `No agricultural seasons available for ${year}.`,
    mahaSeason: 'Maha Season',
    yalaSeason: 'Yala Season',
  },

  si: {
    tagline: 'කෘෂිකාර්මික තොරතුරු',
    heading: 'වගා කන්න පිළිබඳ තොරතුරු',
    description: 'ශ්‍රී ලංකාවේ කෘෂිකාර්මික කන්න, වගා කාලසීමා සහ වාර්ෂික දින දර්ශනය ගවේෂණය කරන්න.',
    refresh: 'දත්ත යාවත්කාලීන කරන්න',
    loading: 'වගා කන්න දත්ත පූරණය වෙමින්...',
    error: 'වගා කන්න දත්ත පූරණය කළ නොහැක',
    errorDescription: 'දැනට වගා කන්න තොරතුරු ලබාගත නොහැක.',
    retry: 'නැවත උත්සාහ කරන්න',
    totalSeasons: 'මුළු වගා කන්න',
    mahaSeasons: 'මහ කන්න',
    yalaSeasons: 'යල කන්න',
    activeSeasons: 'ක්‍රියාත්මක වගා කන්න',
    currentSeason: 'වත්මන් වගා කන්නය',
    progress: 'කන්නයේ ප්‍රගතිය',
    elapsed: (count: number, total: number) =>
      `දින ${total} න් දින ${count} ක් ගත වී ඇත`,
    noActive: 'ක්‍රියාත්මක වගා කන්නයක් නොමැත',
    noActiveDescription: 'අද දිනයට අදාළ වගා කන්නයක් API වාර්තාවල නොමැත.',
    explorer: 'වගා කන්න ගවේෂණය',
    explorerDescription: 'වගා කන්න වාර්තා සොයන්න, පෙරහන් කරන්න සහ සසඳන්න.',
    search: 'වගා කන්න සොයන්න',
    searchPlaceholder: 'කන්නයේ නම, කේතය හෝ වර්ෂය අනුව සොයන්න...',
    seasonType: 'කන්න වර්ගය',
    allTypes: 'සියලුම කන්න වර්ග',
    maha: 'මහ',
    yala: 'යල',
    status: 'කන්නයේ තත්ත්වය',
    allStatuses: 'සියලුම තත්ත්ව',
    active: 'ක්‍රියාත්මක',
    upcoming: 'ඉදිරියේදී',
    completed: 'අවසන් වූ',
    year: 'ආරම්භක වර්ෂය',
    allYears: 'සියලුම වර්ෂ',
    sort: 'කන්න අනුපිළිවෙළ',
    latest: 'නවතම වර්ෂය පළමුව',
    oldest: 'පැරණිතම වර්ෂය පළමුව',
    found: (count: number) =>
      `වගා කන්න ${count} ක් හමු විය`,
    reset: 'පෙරහන් යළි සකසන්න',
    empty: 'වගා කන්න හමු නොවීය',
    emptyDescription: 'ඔබගේ සෙවුම හෝ පෙරහන් වෙනස් කරන්න.',
    previous: 'පෙර පිටුව',
    next: 'ඊළඟ පිටුව',
    page: (current: number, total: number) =>
      `පිටු ${total} න් ${current} වන පිටුව`,
    source: 'නිල කෘෂිකාර්මික දත්ත',
    sourceDescription: 'වගා කන්න වාර්තා ශ්‍රී ලංකා කෘෂිකර්ම දෙපාර්තමේන්තුවේ CROPIX API මගින් ලබා ගනී. කන්නයේ තත්ත්වය සහ ප්‍රගතිය ආරම්භක හා අවසාන දින අනුව ගණනය කරයි. මෙම වාර්තා විශේෂිත බෝග සඳහා වගා නිර්දේශ නොවේ.',
    visitPortal: 'නිල API වෙබ් අඩවියට පිවිසෙන්න',
    agriculturalSeason: 'වගා කන්නය',
    startDate: 'ආරම්භක දිනය',
    endDate: 'අවසාන දිනය',
    duration: 'කන්නයේ කාලසීමාව',
    days: 'දින',
    calendar: 'කෘෂිකාර්මික දින දර්ශනය',
    calendarDescription: 'වාර්ෂික වගා කන්න ගවේෂණය කරන්න',
    previousYear: 'පෙර වර්ෂය',
    nextYear: 'ඊළඟ වර්ෂය',
    noCalendar: (year: number) =>
      `${year} වර්ෂය සඳහා වගා කන්න දත්ත නොමැත.`,
    mahaSeason: 'මහ කන්නය',
    yalaSeason: 'යල කන්නය',
  },

  ta: {
    tagline: 'விவசாய நுண்ணறிவு',
    heading: 'பருவகாலத் தகவல்கள்',
    description: 'இலங்கையின் விவசாயப் பருவங்கள், பயிரிடும் காலங்கள் மற்றும் வருடாந்த நாட்காட்டியை ஆராயுங்கள்.',
    refresh: 'தரவைப் புதுப்பிக்கவும்',
    loading: 'விவசாயப் பருவங்கள் ஏற்றப்படுகின்றன...',
    error: 'பருவத் தரவுகளை ஏற்ற முடியவில்லை',
    errorDescription: 'பருவகாலத் தகவல்கள் தற்போது கிடைக்கவில்லை.',
    retry: 'மீண்டும் முயற்சிக்கவும்',
    totalSeasons: 'மொத்தப் பருவங்கள்',
    mahaSeasons: 'பெரும்போகப் பருவங்கள்',
    yalaSeasons: 'சிறுபோகப் பருவங்கள்',
    activeSeasons: 'நடைபெறும் பருவங்கள்',
    currentSeason: 'தற்போதைய விவசாயப் பருவம்',
    progress: 'பருவ முன்னேற்றம்',
    elapsed: (count: number, total: number) =>
      `${total} நாட்களில் ${count} நாட்கள் கடந்துள்ளன`,
    noActive: 'தற்போது விவசாயப் பருவம் இல்லை',
    noActiveDescription: 'இன்றைய தேதிக்குரிய பருவம் API பதிவுகளில் இல்லை.',
    explorer: 'விவசாயப் பருவங்களை ஆராயுங்கள்',
    explorerDescription: 'பருவப் பதிவுகளைத் தேடி, வடிகட்டி ஒப்பிடுங்கள்.',
    search: 'பருவங்களைத் தேடுங்கள்',
    searchPlaceholder: 'பருவப் பெயர், குறியீடு அல்லது ஆண்டின் மூலம் தேடுங்கள்...',
    seasonType: 'பருவ வகை',
    allTypes: 'அனைத்துப் பருவ வகைகள்',
    maha: 'பெரும்போகம்',
    yala: 'சிறுபோகம்',
    status: 'பருவ நிலை',
    allStatuses: 'அனைத்து நிலைகள்',
    active: 'நடைபெறுகிறது',
    upcoming: 'வரவிருக்கும்',
    completed: 'நிறைவடைந்தது',
    year: 'தொடக்க ஆண்டு',
    allYears: 'அனைத்து ஆண்டுகள்',
    sort: 'பருவங்களை வரிசைப்படுத்தவும்',
    latest: 'புதிய ஆண்டு முதலில்',
    oldest: 'பழைய ஆண்டு முதலில்',
    found: (count: number) =>
      `${count} பருவங்கள் கிடைத்துள்ளன`,
    reset: 'வடிகட்டிகளை மீட்டமைக்கவும்',
    empty: 'பருவங்கள் கிடைக்கவில்லை',
    emptyDescription: 'தேடல் அல்லது வடிகட்டிகளை மாற்றி முயற்சிக்கவும்.',
    previous: 'முந்தைய பக்கம்',
    next: 'அடுத்த பக்கம்',
    page: (current: number, total: number) =>
      `${total} பக்கங்களில் பக்கம் ${current}`,
    source: 'அதிகாரப்பூர்வ விவசாயத் தரவு',
    sourceDescription: 'பருவப் பதிவுகள் இலங்கை விவசாயத் திணைக்களத்தின் CROPIX API மூலம் பெறப்படுகின்றன. பருவ நிலையும் முன்னேற்றமும் தொடக்க மற்றும் முடிவுத் தேதிகளின் அடிப்படையில் கணக்கிடப்படுகின்றன. இவை குறிப்பிட்ட பயிர்களுக்கான நடவுப் பரிந்துரைகள் அல்ல.',
    visitPortal: 'அதிகாரப்பூர்வ API தளத்தைப் பார்வையிடுங்கள்',
    agriculturalSeason: 'விவசாயப் பருவம்',
    startDate: 'தொடக்கத் தேதி',
    endDate: 'முடிவுத் தேதி',
    duration: 'பருவ கால அளவு',
    days: 'நாட்கள்',
    calendar: 'விவசாய நாட்காட்டி',
    calendarDescription: 'வருடாந்த பயிரிடும் பருவங்களை ஆராயுங்கள்',
    previousYear: 'முந்தைய ஆண்டு',
    nextYear: 'அடுத்த ஆண்டு',
    noCalendar: (year: number) =>
      `${year} ஆண்டிற்கான விவசாயப் பருவங்கள் கிடைக்கவில்லை.`,
    mahaSeason: 'பெரும்போகப் பருவம்',
    yalaSeason: 'சிறுபோகப் பருவம்',
  },
}

export type SeasonLanguage = keyof typeof seasonTranslations

export function localizeSeasonType(
  type: string,
  language: SeasonLanguage
) {
  const text = seasonTranslations[language]

  if (type === 'Maha') return text.maha
  if (type === 'Yala') return text.yala

  return type
}

export function localizeSeasonStatus(
  status: string,
  language: SeasonLanguage
) {
  const text = seasonTranslations[language]

  if (status === 'Active') return text.active
  if (status === 'Upcoming') return text.upcoming
  if (status === 'Completed') return text.completed

  return status
}

export function getSeasonLocale(
  language: SeasonLanguage
) {
  return {
    en: 'en-GB',
    si: 'si-LK',
    ta: 'ta-LK',
  }[language]
}

export function localizeSeasonDate(
  date: string,
  language: SeasonLanguage
) {
  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return date
  }

  return new Intl.DateTimeFormat(
    getSeasonLocale(language),
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }
  ).format(parsedDate)
}

export function getLocalizedMonths(
  language: SeasonLanguage
) {
  const formatter = new Intl.DateTimeFormat(
    getSeasonLocale(language),
    {
      month: 'short',
      timeZone: 'UTC',
    }
  )

  return Array.from(
    { length: 12 },
    (_, index) =>
      formatter.format(
        new Date(Date.UTC(2026, index, 1))
      )
  )
}