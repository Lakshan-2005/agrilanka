export const explorerTranslations = {
  en: {
    tagline: 'AGRICULTURAL DATA CENTER',
    heading: 'Data Explorer',
    description: 'Browse, search and export official agricultural datasets.',
    refresh: 'Refresh Data',
    loading: 'Loading agricultural datasets...',
    error: 'Unable to load datasets',
    errorDescription: 'Agricultural datasets are currently unavailable.',
    retry: 'Try Again',

    banner: 'OFFICIAL AGRICULTURAL DATABASE',
    bannerHeading: 'Explore agricultural information',
    bannerDescription: 'Access structured agricultural records from the Department of Agriculture, Sri Lanka.',

    availableDatasets: 'Available Datasets',
    totalRecords: 'Total Dataset Records',
    exportFormats: 'Export Formats',

    dataset: 'Dataset',
    records: 'records',
    search: 'Search dataset',
    searchPlaceholder: 'Search records...',
    clearSearch: 'Clear search',
    exportCSV: 'Export CSV',
    exportJSON: 'Export JSON',
    matchingRecords: 'matching records',
    rowsPerPage: 'Rows per page',

    showing: (start: number, end: number, total: number) =>
      `Showing ${start}–${end} of ${total} records`,

    firstPage: 'First page',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    lastPage: 'Last page',

    endpoint: 'API Endpoint Information',
    endpointDescription: 'Official source for the selected dataset',
    copyEndpoint: 'Copy API endpoint',
    copied: 'Copied successfully',
    copyError: 'Unable to copy. Please select and copy the URL manually.',

    requestMethod: 'Request Method',
    responseFormat: 'Response Format',
    loadedRecords: 'Loaded Records',

    sourceDescription: 'Data is retrieved from the official CROPIX API. Exports contain all matching records from the selected dataset, including records on other pages. Missing information is preserved rather than replaced with estimated values.',

    documentation: 'Visit Official API Documentation',

    crops: 'Crops',
    categories: 'Crop Categories',
    subcategories: 'Crop Subcategories',
    provinces: 'Provinces',
    districts: 'Districts',
    seasons: 'Agricultural Seasons',

    noRecords: 'No records found',
    noRecordsDescription: 'Try changing your search.',
    notAvailable: 'Not available',
    apiData: 'API Data',
    sort: 'Sort',
  },

  si: {
    tagline: 'කෘෂිකාර්මික දත්ත මධ්‍යස්ථානය',
    heading: 'දත්ත ගවේෂණය',
    description: 'නිල කෘෂිකාර්මික දත්ත කට්ටල පිරික්සන්න, සොයන්න සහ බාගත කරන්න.',
    refresh: 'දත්ත යාවත්කාලීන කරන්න',
    loading: 'කෘෂිකාර්මික දත්ත පූරණය වෙමින්...',
    error: 'දත්ත කට්ටල පූරණය කළ නොහැක',
    errorDescription: 'දැනට කෘෂිකාර්මික දත්ත කට්ටල ලබාගත නොහැක.',
    retry: 'නැවත උත්සාහ කරන්න',

    banner: 'නිල කෘෂිකාර්මික දත්ත ගබඩාව',
    bannerHeading: 'කෘෂිකාර්මික තොරතුරු ගවේෂණය කරන්න',
    bannerDescription: 'ශ්‍රී ලංකා කෘෂිකර්ම දෙපාර්තමේන්තුවේ ව්‍යුහගත කෘෂිකාර්මික වාර්තා ලබාගන්න.',

    availableDatasets: 'ලබාගත හැකි දත්ත කට්ටල',
    totalRecords: 'මුළු දත්ත වාර්තා',
    exportFormats: 'බාගත කිරීමේ ආකෘති',

    dataset: 'දත්ත කට්ටලය',
    records: 'වාර්තා',
    search: 'දත්ත කට්ටලය සොයන්න',
    searchPlaceholder: 'වාර්තා සොයන්න...',
    clearSearch: 'සෙවුම ඉවත් කරන්න',
    exportCSV: 'CSV බාගත කරන්න',
    exportJSON: 'JSON බාගත කරන්න',
    matchingRecords: 'ගැළපෙන වාර්තා',
    rowsPerPage: 'පිටුවකට පේළි ගණන',

    showing: (start: number, end: number, total: number) =>
      `වාර්තා ${total} න් ${start}–${end} දක්වා පෙන්වයි`,

    firstPage: 'පළමු පිටුව',
    previousPage: 'පෙර පිටුව',
    nextPage: 'ඊළඟ පිටුව',
    lastPage: 'අවසාන පිටුව',

    endpoint: 'API අන්ත ලක්ෂ්‍ය තොරතුරු',
    endpointDescription: 'තෝරාගත් දත්ත කට්ටලයේ නිල මූලාශ්‍රය',
    copyEndpoint: 'API ලිපිනය පිටපත් කරන්න',
    copied: 'සාර්ථකව පිටපත් කරන ලදී',
    copyError: 'පිටපත් කළ නොහැක. කරුණාකර URL ලිපිනය තෝරා පිටපත් කරන්න.',

    requestMethod: 'ඉල්ලීම් ක්‍රමය',
    responseFormat: 'ප්‍රතිචාර ආකෘතිය',
    loadedRecords: 'පූරණය කළ වාර්තා',

    sourceDescription: 'දත්ත නිල CROPIX API මගින් ලබා ගනී. බාගත කරන ගොනුවල අනෙකුත් පිටුවල ඇති වාර්තා ඇතුළුව තෝරාගත් දත්ත කට්ටලයේ සියලුම ගැළපෙන වාර්තා අඩංගු වේ. නොමැති තොරතුරු ඇස්තමේන්තුගත අගයන් මගින් ප්‍රතිස්ථාපනය නොකරයි.',

    documentation: 'නිල API ලේඛන වෙත පිවිසෙන්න',

    crops: 'බෝග',
    categories: 'බෝග කාණ්ඩ',
    subcategories: 'බෝග උපකාණ්ඩ',
    provinces: 'පළාත්',
    districts: 'දිස්ත්‍රික්ක',
    seasons: 'වගා කන්න',

    noRecords: 'වාර්තා හමු නොවීය',
    noRecordsDescription: 'ඔබගේ සෙවුම වෙනස් කර බලන්න.',
    notAvailable: 'ලබාගත නොහැක',
    apiData: 'API දත්ත',
    sort: 'අනුපිළිවෙළ',
  },

  ta: {
    tagline: 'விவசாயத் தரவு மையம்',
    heading: 'தரவு ஆய்வு',
    description: 'அதிகாரப்பூர்வ விவசாயத் தரவுத் தொகுப்புகளைப் பார்வையிட்டு, தேடி, பதிவிறக்குங்கள்.',
    refresh: 'தரவைப் புதுப்பிக்கவும்',
    loading: 'விவசாயத் தரவுகள் ஏற்றப்படுகின்றன...',
    error: 'தரவுத் தொகுப்புகளை ஏற்ற முடியவில்லை',
    errorDescription: 'விவசாயத் தரவுத் தொகுப்புகள் தற்போது கிடைக்கவில்லை.',
    retry: 'மீண்டும் முயற்சிக்கவும்',

    banner: 'அதிகாரப்பூர்வ விவசாயத் தரவுத்தளம்',
    bannerHeading: 'விவசாயத் தகவல்களை ஆராயுங்கள்',
    bannerDescription: 'இலங்கை விவசாயத் திணைக்களத்தின் கட்டமைக்கப்பட்ட விவசாயப் பதிவுகளைப் பெறுங்கள்.',

    availableDatasets: 'கிடைக்கும் தரவுத் தொகுப்புகள்',
    totalRecords: 'மொத்தத் தரவுப் பதிவுகள்',
    exportFormats: 'பதிவிறக்க வடிவங்கள்',

    dataset: 'தரவுத் தொகுப்பு',
    records: 'பதிவுகள்',
    search: 'தரவுத் தொகுப்பைத் தேடுங்கள்',
    searchPlaceholder: 'பதிவுகளைத் தேடுங்கள்...',
    clearSearch: 'தேடலை அழிக்கவும்',
    exportCSV: 'CSV பதிவிறக்கம்',
    exportJSON: 'JSON பதிவிறக்கம்',
    matchingRecords: 'பொருந்தும் பதிவுகள்',
    rowsPerPage: 'ஒரு பக்கத்திற்கான வரிசைகள்',

    showing: (start: number, end: number, total: number) =>
      `${total} பதிவுகளில் ${start}–${end} காட்டப்படுகின்றன`,

    firstPage: 'முதல் பக்கம்',
    previousPage: 'முந்தைய பக்கம்',
    nextPage: 'அடுத்த பக்கம்',
    lastPage: 'கடைசிப் பக்கம்',

    endpoint: 'API முனைப்புள்ளித் தகவல்',
    endpointDescription: 'தேர்ந்தெடுக்கப்பட்ட தரவுத் தொகுப்பின் அதிகாரப்பூர்வ மூலம்',
    copyEndpoint: 'API முகவரியை நகலெடுக்கவும்',
    copied: 'வெற்றிகரமாக நகலெடுக்கப்பட்டது',
    copyError: 'நகலெடுக்க முடியவில்லை. URL முகவரியைத் தேர்ந்தெடுத்து நகலெடுக்கவும்.',

    requestMethod: 'கோரிக்கை முறை',
    responseFormat: 'பதில் வடிவம்',
    loadedRecords: 'ஏற்றப்பட்ட பதிவுகள்',

    sourceDescription: 'அதிகாரப்பூர்வ CROPIX API மூலம் தரவுகள் பெறப்படுகின்றன. பதிவிறக்கப்பட்ட கோப்புகளில் மற்ற பக்கங்களில் உள்ள பதிவுகள் உட்பட தேர்ந்தெடுக்கப்பட்ட தரவுத் தொகுப்பின் அனைத்துப் பொருந்தும் பதிவுகளும் அடங்கும். கிடைக்காத தகவல்கள் மதிப்பிடப்பட்ட தரவுகளால் மாற்றப்படுவதில்லை.',

    documentation: 'அதிகாரப்பூர்வ API ஆவணங்களைப் பார்வையிடுங்கள்',

    crops: 'பயிர்கள்',
    categories: 'பயிர் வகைகள்',
    subcategories: 'பயிர் துணை வகைகள்',
    provinces: 'மாகாணங்கள்',
    districts: 'மாவட்டங்கள்',
    seasons: 'விவசாயப் பருவங்கள்',

    noRecords: 'பதிவுகள் கிடைக்கவில்லை',
    noRecordsDescription: 'தேடலை மாற்றி முயற்சிக்கவும்.',
    notAvailable: 'கிடைக்கவில்லை',
    apiData: 'API தரவு',
    sort: 'வரிசைப்படுத்து',
  },
}