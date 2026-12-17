// Dates below were read from the cited pages on 2026-12-17.
// Kansas and Louisiana are omitted: the Kansas agency page returned 403,
// and the Louisiana brochure PDF had no extractable date text.

const lastChecked = '2026-12-17';

const florida = {
  code: 'FL',
  name: 'Florida',
  path: '/bat-eviction-deadline/',
  bannerTitle: 'Florida exclusion deadline: April 15',
  bannerText: 'Maternity season is April 16 through August 14. Exclusion devices cannot be used then.',
  summary: 'April 16 through August 14. Exclusion devices cannot be used. April 15 is the last day before that season, and exclusions resume August 15.',
  kindLabel: 'Legal rule.',
  sourceName: 'Fla. Admin. Code r. 68A-9.010',
  sourceUrl: 'https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-68A-9-010'
};

const pages = [
  {
    code: 'IL',
    slug: 'illinois',
    name: 'Illinois',
    path: '/bat-eviction-deadline/illinois/',
    title: "Illinois's Permanent Bat Eviction Windows",
    description: 'Illinois allows permanent bat eviction without extra DNR authorization from March 15 through May 15 and August 5 through October 30. Other dates need that authorization. Exterior and interior exclusion may be done any time of year.',
    kicker: 'Illinois bat rule',
    heading: "Illinois's permanent bat eviction windows",
    holds: '5/16-8/4,10/31-3/14',
    count: {
      openLabel: 'days until {date}.',
      openLabelOne: 'day until {date}.',
      zeroLabel: 'days left. {date} is today.',
      holdLabel: 'days until permanent eviction without that authorization resumes.',
      holdLabelOne: 'day until permanent eviction without that authorization resumes.',
      openNote: '{date}, {year} is the last day of this period for permanent eviction without the extra Illinois DNR authorization in section 525.55(c). Temperature and flight conditions in the rule still apply.',
      zeroNote: '{date} is the last day of this period for permanent eviction without the extra Illinois DNR authorization in section 525.55(c). Temperature and flight conditions in the rule still apply.',
      holdNote: 'Permanent eviction needs Illinois DNR authorization through {end}. The next period that does not use that extra authorization starts {resume}. Exterior and interior exclusion may be performed at any time of the year.'
    },
    fallback: {
      days: 'May 15 and October 30',
      label: 'are the last days of the two periods for permanent eviction without extra Illinois DNR authorization.',
      note: 'Permanent eviction from May 16 through August 4, and from October 31 through March 14, needs that authorization. Exterior and interior exclusion may be performed at any time of the year.'
    },
    intro: 'Illinois Administrative Code title 17, section 525.55 sets these dates for permittees. The countdown follows the calendar boundaries. It does not remove the temperature or flight conditions in the rule.',
    periods: [
      {
        heading: 'March 15 through May 15. Permanent eviction without extra authorization.',
        text: 'The rule allows permanent eviction in this span when outdoor temperatures are forecasted to exceed 50 degrees F at dusk for a minimum of two consecutive nights. May 15 is the last day of this span.'
      },
      {
        heading: 'August 5 through October 30. Permanent eviction without extra authorization.',
        text: 'The same 50-degree forecast applies, and the permittee has to have made a reasonable attempt to determine that young are capable of flight. October 30 is the last day of this span.'
      },
      {
        heading: 'May 16 through August 4, and October 31 through March 14. Extra authorization.',
        text: 'Permanent eviction in these spans is allowed only if the conditions in section 525.55(c)(3) are met, including species identification, a finding that bats are in living quarters or a place where people congregate, and authority from Department staff.'
      },
      {
        heading: 'Any time of year. Exterior and interior exclusion.',
        text: 'Section 525.55(b) says exterior and interior exclusion may be performed at any time of the year. The countdown is about permanent eviction, not that exclusion sentence.'
      }
    ],
    after: [
      'Section 525.55(a) says bats may not be shot, trapped, transported, or held in confinement except as allowed by section 525.75. Section 525.55(d) says a violation is a Class B misdemeanor. This page does not describe what section 525.75 allows.'
    ],
    steps: [
      'Read the temperature and flight conditions before treating May 15 or October 30 as an open day for permanent eviction.',
      'Ask whether the work is exterior or interior exclusion, which the rule allows at any time of year, or permanent eviction, which has the date limits above.',
      'If the date falls in a restricted span, the rule requires the permittee to contact Department staff before permanent eviction.'
    ],
    caveat: 'Rules can change. This is a summary of the public regulation, not legal advice. Confirm the current text before work starts.',
    listingsHeading: 'Find an Illinois bat removal pro',
    stateLink: 'All Illinois cities',
    sources: [
      {
        name: 'Ill. Admin. Code tit. 17, § 525.55, Bats',
        url: 'https://www.law.cornell.edu/regulations/illinois/Ill-Admin-Code-tit-17-SS-525.55'
      }
    ],
    sourceNote: '',
    faqs: [
      {
        q: 'When can permanent eviction of bats be done in Illinois without extra DNR authorization?',
        a: 'Ill. Admin. Code tit. 17, § 525.55(c) allows permanent eviction from March 15 through May 15 when outdoor temperatures are forecasted to exceed 50 degrees F at dusk for at least two consecutive nights, and from August 5 through October 30 when that forecast applies and the permittee has made a reasonable attempt to determine young can fly.'
      },
      {
        q: 'When does permanent eviction need Illinois DNR authorization?',
        a: 'From May 16 through August 4 and from October 31 through March 14, permanent eviction may be performed only if the conditions in section 525.55(c)(3) are met, including contact with Department staff for authority.'
      },
      {
        q: 'Can bats be excluded in Illinois at any time of year?',
        a: 'Section 525.55(b) says exterior and interior exclusion may be performed at any time of the year. That sentence is separate from the permanent-eviction dates.'
      },
      {
        q: 'What else does the Illinois bat rule prohibit?',
        a: 'Section 525.55(a) says bats may not be shot, trapped, transported, or held in confinement except as allowed by section 525.75. A violation of section 525.55 is a Class B misdemeanor.'
      }
    ],
    bannerTitle: 'Illinois permanent eviction: May 15 and October 30',
    bannerText: 'Those are the last days of the two periods that do not need extra Illinois DNR authorization. Exclusion may be done any time of year.',
    summary: 'Permanent eviction without extra authorization: March 15 through May 15 and August 5 through October 30. May 16 through August 4 and October 31 through March 14 need Illinois DNR authorization. Exterior and interior exclusion may be performed any time of year.',
    kindLabel: 'Legal rule.',
    sourceName: 'Ill. Admin. Code tit. 17, § 525.55',
    sourceUrl: 'https://www.law.cornell.edu/regulations/illinois/Ill-Admin-Code-tit-17-SS-525.55'
  },
  {
    code: 'MD',
    slug: 'maryland',
    name: 'Maryland',
    path: '/bat-eviction-deadline/maryland/',
    title: "Maryland's Bat Colony Exclusion Dates",
    description: 'In Maryland, a bat colony with more than 10 adults needs prior DNR approval to be excluded from March 1 through August 31. Colonies of 10 or fewer adults do not. DNR recommends waiting until September 1.',
    kicker: 'Maryland bat rule',
    heading: "Maryland's bat colony exclusion dates",
    holds: '3/1-8/31',
    count: {
      openLabel: 'days until {date}.',
      openLabelOne: 'day until {date}.',
      zeroLabel: 'days left. {date} is today.',
      holdLabel: 'days until prior approval is no longer required for larger colonies.',
      holdLabelOne: 'day until prior approval is no longer required for larger colonies.',
      openNote: '{date}, {year} is the last day before March 1. From March 1 through August 31, a colony with more than 10 adults needs prior approval before exclusion.',
      zeroNote: '{date} is the last day before March 1. From March 1 through August 31, a colony with more than 10 adults needs prior approval before exclusion.',
      holdNote: 'Prior approval is required through {end} for colonies with more than 10 adults. {resume} is the next day outside that period. Colonies of 10 or fewer adults do not need prior approval at any time of year.'
    },
    fallback: {
      days: 'The day before March 1',
      label: 'is the last day to exclude a colony of more than 10 adults without prior approval.',
      note: 'That approval is required from March 1 through August 31. Colonies of 10 or fewer adults do not need it at any time of year. In a leap year the day before March 1 is February 29.'
    },
    intro: 'COMAR 08.03.15.20 is the legal rule. The countdown is the day before March 1, because the prior-approval period starts March 1. It applies to colonies with more than 10 adults.',
    periods: [
      {
        heading: 'March 1 through August 31. Colonies with more than 10 adults.',
        text: 'The rule says bat colonies containing more than 10 adults, whether or not young are present, require prior approval from the Service to be excluded from buildings in this span.'
      },
      {
        heading: 'Any time of year. Colonies of 10 or fewer adults.',
        text: 'The rule says colonies containing 10 or fewer adults do not require prior approval for exclusion at any time of the year.'
      },
      {
        heading: 'September 1. DNR recommendation.',
        text: 'The Maryland DNR bats-in-houses page says DNR recommends waiting until September 1 to exclude if at all possible. That sentence is a recommendation. The regulation’s prior-approval period ends August 31.'
      }
    ],
    after: [
      'The same DNR page describes March 1 to August 31 as the active colony period and says forms are needed if there are 10 or more bats, a rare, threatened, or endangered species, or pups. The regulation’s threshold on this page is “more than 10 adults.” The DNR page’s “10 or more” wording is broader.',
      'The rule also says exclusion of a bat colony and sealing of active entrances shall take place before hibernation. It does not give a hibernation date. A wildlife damage control operator shall remove bats only by nonlethal methods, except when a state or local public health department requires lethal removal.'
    ],
    steps: [
      'Count adults before relying on the “10 or fewer” exception. The prior-approval period applies to colonies with more than 10 adults.',
      'The day before March 1 is February 28, or February 29 in a leap year. The countdown uses that calendar day.',
      'DNR’s September 1 recommendation is separate from the regulation’s August 31 end date.'
    ],
    caveat: 'Rules can change. This is a summary of the public regulation and the DNR page, not legal advice. Confirm the current text before work starts.',
    listingsHeading: 'Find a Maryland bat removal pro',
    stateLink: 'All Maryland cities',
    sources: [
      {
        name: 'COMAR 08.03.15.20, Operations and Procedure — Bats',
        url: 'https://www.law.cornell.edu/regulations/maryland/COMAR-08-03-15-20'
      },
      {
        name: 'Maryland DNR, Bats in Houses',
        url: 'https://dnr.maryland.gov/wildlife/pages/plants_wildlife/bats/batsinhome.aspx'
      }
    ],
    sourceNote: 'The countdown follows COMAR’s “more than 10 adults” threshold and the March 1 through August 31 dates. The DNR page also says “10 or more bats,” listed species, or pups can require forms, and it recommends September 1.',
    faqs: [
      {
        q: 'When does a Maryland bat colony need prior approval before exclusion?',
        a: 'COMAR 08.03.15.20 says colonies containing more than 10 adults, whether or not young are present, require prior approval from the Service to be excluded from buildings from March 1 to August 31.'
      },
      {
        q: 'Do smaller colonies need that approval?',
        a: 'No. The same rule says colonies containing 10 or fewer adults do not require prior approval for exclusion at any time of the year.'
      },
      {
        q: 'What does Maryland DNR recommend?',
        a: 'The DNR bats-in-houses page says DNR recommends waiting until September 1 to exclude if at all possible. That page also says forms are needed during March 1 to August 31 if there are 10 or more bats, a listed species, or pups. The regulation’s count is more than 10 adults.'
      }
    ],
    bannerTitle: 'Maryland colony exclusion: March 1 through August 31',
    bannerText: 'Colonies with more than 10 adults need prior approval then. Colonies of 10 or fewer adults do not.',
    summary: 'March 1 through August 31: colonies with more than 10 adults need prior approval. Colonies of 10 or fewer adults do not, at any time of year. DNR recommends waiting until September 1.',
    kindLabel: 'Legal rule, for colonies with more than 10 adults.',
    sourceName: 'COMAR 08.03.15.20',
    sourceUrl: 'https://www.law.cornell.edu/regulations/maryland/COMAR-08-03-15-20'
  },
  {
    code: 'NC',
    slug: 'north-carolina',
    name: 'North Carolina',
    path: '/bat-eviction-deadline/north-carolina/',
    title: "North Carolina's Bat Eviction Moratorium",
    description: 'North Carolina has a moratorium on bat evictions from May 1 through July 31. April 30 is the last day before it. August 1 is the next day outside it.',
    kicker: 'North Carolina moratorium',
    heading: "North Carolina's bat eviction deadline: April 30",
    holds: '5/1-7/31',
    count: {
      openLabel: 'days until {date}.',
      openLabelOne: 'day until {date}.',
      zeroLabel: 'days left. {date} is today.',
      holdLabel: 'days until the moratorium ends.',
      holdLabelOne: 'day until the moratorium ends.',
      openNote: '{date}, {year} is the last day before the pup-rearing moratorium. The moratorium runs from May 1 through July 31.',
      zeroNote: '{date} is the last day before the pup-rearing moratorium, which starts May 1 and runs through July 31.',
      holdNote: 'The moratorium runs through {end}. {resume} is the next day outside it. Wildlife control agents are prohibited from bat evictions and exclusions during this time unless the Commission approves an exception.'
    },
    fallback: {
      days: 'April 30',
      label: 'is the last day before the pup-rearing moratorium.',
      note: 'The moratorium runs from May 1 through July 31. August 1 is the next day outside it.'
    },
    intro: 'The North Carolina Wildlife Resources Commission calls this a moratorium on its bat page. That page and its conflicts guidance do not cite a numbered date rule. The countdown uses May 1 through July 31 from the bat page.',
    periods: [
      {
        heading: 'May 1 through July 31. Pup-rearing moratorium.',
        text: 'The Commission’s bat page says there is a moratorium on bat evictions during the pup-rearing season from May 1 through July 31, because young bats cannot fly for several weeks and can be trapped inside.'
      },
      {
        heading: 'April 30, then August 1.',
        text: 'April 30 is the last calendar day before May 1. July 31 is the last day of the moratorium named by the Commission. August 1 is the next day outside that span.'
      },
      {
        heading: 'Wildlife control agents.',
        text: 'The Commission’s “Managing Conflicts with Bats” guidance says wildlife control agents are prohibited from performing bat evictions and exclusions from May 1 through July 31. Exceptions can be approved by the Commission case by case. Paid bat eviction has to be done by a licensed wildlife control agent.'
      }
    ],
    after: [],
    steps: [
      'Treat May 1 through July 31 as the closed span the Commission publishes. April 30 is the day before it starts.',
      'A wildlife control agent needs Commission approval for an eviction or exclusion during that span.',
      'The Commission says evictions performed for compensation must be carried out by a licensed wildlife control agent.'
    ],
    caveat: 'This is a summary of Commission pages, not legal advice. The Commission can change the moratorium. Confirm it before work starts.',
    listingsHeading: 'Find a North Carolina bat removal pro',
    stateLink: 'All North Carolina cities',
    sources: [
      {
        name: 'North Carolina Wildlife Resources Commission, Bat',
        url: 'https://www.ncwildlife.gov/species/bat'
      },
      {
        name: 'NCWRC, Managing Conflicts with Bats',
        url: 'https://www.ncwildlife.org/media/1384/download?attachment='
      }
    ],
    sourceNote: 'The species page states the May 1 through July 31 moratorium. The conflicts document says wildlife control agents are prohibited from evictions and exclusions then unless the Commission approves an exception.',
    faqs: [
      {
        q: 'When is the bat eviction moratorium in North Carolina?',
        a: 'The North Carolina Wildlife Resources Commission says there is a moratorium on bat evictions during the pup-rearing season from May 1 through July 31.'
      },
      {
        q: 'What is the last day before that moratorium?',
        a: 'April 30 is the last calendar day before May 1. The moratorium the Commission names runs through July 31, and August 1 is the next day outside it.'
      },
      {
        q: 'Can a wildlife control agent evict bats during the moratorium?',
        a: 'The Commission’s Managing Conflicts with Bats guidance says wildlife control agents are prohibited from performing bat evictions and exclusions from May 1 through July 31. Exceptions can be approved by the Commission on a case-by-case basis.'
      }
    ],
    bannerTitle: 'North Carolina eviction moratorium: May 1 through July 31',
    bannerText: 'April 30 is the last day before it. The Commission calls this a moratorium.',
    summary: 'May 1 through July 31. The Commission calls this a moratorium on bat evictions. April 30 is the last day before it. Wildlife control agents need Commission approval for an exception.',
    kindLabel: 'Agency moratorium.',
    sourceName: 'North Carolina Wildlife Resources Commission',
    sourceUrl: 'https://www.ncwildlife.gov/species/bat'
  },
  {
    code: 'OH',
    slug: 'ohio',
    name: 'Ohio',
    path: '/bat-eviction-deadline/ohio/',
    title: "Ohio's Bat Exclusion Permission Dates",
    description: 'Ohio requires written permission for bat exclusion from May 16 through July 31 when 5 or more bats are present, and from October 15 through March 31. May 15 and October 14 are the last days before those periods.',
    kicker: 'Ohio bat rule',
    heading: "Ohio's bat exclusion permission dates",
    holds: '5/16-7/31,10/15-3/31',
    count: {
      openLabel: 'days until {date}.',
      openLabelOne: 'day until {date}.',
      zeroLabel: 'days left. {date} is today.',
      holdLabel: 'days until this written-permission period ends.',
      holdLabelOne: 'day until this written-permission period ends.',
      openNote: '{date}, {year} is the last day before the next period when written permission from the Division of Wildlife is required.',
      zeroNote: '{date} is the last day before the next period when written permission from the Division of Wildlife is required.',
      holdNote: 'Written permission is required through {end} for this restricted period. The next day outside it is {resume}. From May 16 through July 31, the rule applies when 5 or more bats are present. The Division guidelines describe October 15 through March 31 as applying if any bats are present.'
    },
    fallback: {
      days: 'May 15 and October 14',
      label: 'are the last days before Ohio’s written-permission periods.',
      note: 'Written permission is required from May 16 through July 31 when 5 or more bats are present, and from October 15 through March 31.'
    },
    intro: 'Ohio Administrative Code 1501:31-15-03(H)(5) is the rule. The Division of Wildlife’s bat exclusion guidelines use the same two periods. The countdown is the day before each period starts.',
    periods: [
      {
        heading: 'May 16 through July 31, when 5 or more bats are present.',
        text: 'The rule makes it unlawful to perform bat exclusion or bat eviction without written permission from the chief of the Division of Wildlife or their designee in this span, when five or more bats are present or observed during the inspection and bat watch or bat watches. May 15 is the last day before this span. The guidelines say that if four or fewer bats are present, exclusion can be performed without that authorization.'
      },
      {
        heading: 'October 15 through March 31.',
        text: 'The rule requires that same written permission from October 15 through March 31. October 14 is the last day before October 15. The guidelines describe this period as applying if any bats are present.'
      },
      {
        heading: 'April 1 through May 15, and August 1 through the start of the fall period.',
        text: 'Those are the gaps between the two restricted periods. The guidelines call April 1 through May 15 and August 1 through October 15 the ideal periods. The same guidelines, and the rule, start the fall restricted period on October 15. This page counts October 14 as the last day before the permission requirement.'
      }
    ],
    after: [
      'The guidelines say interior routes from an attic into living space may be sealed or blocked at any time without a permit. Exterior routes may not be sealed without first installing an exclusion device, unless the Division approves otherwise.',
      'The rule says it is unlawful to kill or euthanize a bat unless a bite or potential exposure to rabies has occurred. It also says it is unlawful for a person who is not a licensed commercial nuisance wild animal control operator to charge a fee for bat exclusion or bat eviction, unless an exemption in the rule applies. The guidelines say bats may not be intentionally killed or harmed unless human rabies exposure is suspected.'
    ],
    steps: [
      'Inspect for bats before exclusion. From May 16 through July 31 the rule also requires two bat watches in a seven-day period, unless five or more bats are already observed.',
      'If five or more bats are present from May 16 through July 31, or if the date falls from October 15 through March 31, get written permission before exclusion or eviction.',
      'Closing gaps into living space is not the same thing as sealing the bats’ exterior exit. The guidelines allow interior sealing at any time and still require an exclusion device before exterior routes are sealed.'
    ],
    caveat: 'Rules can change. This is a summary of the public rule and the Division guidelines, not legal advice. Confirm the current text before work starts.',
    listingsHeading: 'Find an Ohio bat removal pro',
    stateLink: 'All Ohio cities',
    sources: [
      {
        name: 'Ohio Admin. Code 1501:31-15-03',
        url: 'https://codes.ohio.gov/ohio-administrative-code/rule-1501:31-15-03'
      },
      {
        name: 'Ohio Division of Wildlife, Bat Exclusion Guidelines',
        url: 'https://dam.assets.ohio.gov/image/upload/ohiodnr.gov/documents/wildlife/permits/Bat-Exclusion-Guidelines.pdf'
      }
    ],
    sourceNote: 'The rule and the guidelines both start the fall written-permission period on October 15. The guidelines also describe ideal periods as April 1 through May 15 and August 1 through October 15. The countdown uses the day before each restricted period in the rule.',
    faqs: [
      {
        q: 'When does Ohio require written permission before bat exclusion?',
        a: 'Ohio Admin. Code 1501:31-15-03 makes it unlawful to perform bat exclusion or bat eviction without written permission from the chief of the Division of Wildlife or their designee from May 16 through July 31 when five or more bats are present or observed, and from October 15 through March 31.'
      },
      {
        q: 'Does the summer rule apply to every colony?',
        a: 'The May 16 through July 31 permission requirement applies when five or more bats are present or observed. The Division guidelines say that if four or fewer bats are present, exclusion can be performed without that authorization. The guidelines describe October 15 through March 31 as applying if any bats are present.'
      },
      {
        q: 'What are the last days before those permission periods?',
        a: 'May 15 is the last day before May 16. October 14 is the last day before October 15. August 1 is the first day after July 31, and April 1 is the first day after March 31.'
      },
      {
        q: 'Can entry points inside the house be closed during a restricted period?',
        a: 'The Division guidelines say interior routes into living space may be sealed or blocked at any time without a permit. They also say exterior routes may not be sealed without first installing an exclusion device, unless the Division approves otherwise.'
      }
    ],
    bannerTitle: 'Ohio exclusion permission: May 15 and October 14',
    bannerText: 'Written permission is required May 16 through July 31 when 5 or more bats are present, and October 15 through March 31.',
    summary: 'Written permission is required May 16 through July 31 when 5 or more bats are present, and October 15 through March 31. May 15 and October 14 are the last days before those periods.',
    kindLabel: 'Legal rule.',
    sourceName: 'Ohio Admin. Code 1501:31-15-03',
    sourceUrl: 'https://codes.ohio.gov/ohio-administrative-code/rule-1501:31-15-03'
  }
];

const byCode = { FL: florida };
pages.forEach(page => {
  byCode[page.code] = page;
});

const guidance = [
  {
    name: 'District of Columbia',
    window: 'May through August. DOEE says exclusions of maternity colonies should never be performed then, and to wait until September 1.',
    sourceName: 'DOEE, Bat Removals and Exclusions',
    sourceUrl: 'https://doee.dc.gov/sites/default/files/dc/sites/ddoe/service_content/attachments/Bat%20Exclusions.pdf'
  },
  {
    name: 'Georgia',
    window: 'April 1 through July 31. Georgia DNR says bat exclusions should be avoided then.',
    sourceName: 'Georgia DNR, Excluding Bats From Your House',
    sourceUrl: 'https://georgiawildlife.com/ExcludingBatsFromYourHouse'
  },
  {
    name: 'Indiana',
    window: 'June 1 through August 15. Indiana DNR’s FAQ says removal is not advised until the fall.',
    sourceName: 'Indiana DNR, Mammals FAQ',
    sourceUrl: 'https://www.in.gov/dnr/fish-and-wildlife/nongame-and-endangered-wildlife/mammals/mammals-faq'
  },
  {
    name: 'Kentucky',
    window: 'Mid-May to mid-August for flightless young. The recommended date after which operators work maternity colonies is August 15.',
    sourceName: 'Kentucky Department of Fish and Wildlife Resources, Bats of Kentucky',
    sourceUrl: 'https://fw.ky.gov/Wildlife/Pages/Bats-of-Kentucky.aspx'
  },
  {
    name: 'Missouri',
    window: 'May, June, or July. The Department of Conservation says young may be present then, and to delay action until they can exit with the adults.',
    sourceName: 'Missouri Department of Conservation, Bat Control',
    sourceUrl: 'https://mdc.mo.gov/wildlife/nuisance-problem-species/bat-control'
  },
  {
    name: 'Oklahoma',
    window: 'Until about late July, when the young are old enough to fly. The department does not give a start date.',
    sourceName: 'Oklahoma Department of Wildlife Conservation',
    sourceUrl: 'https://wildlifedepartment.com/outdoorok/ooj/problem-wildlife-guests-or-pesky-pests'
  },
  {
    name: 'Pennsylvania',
    window: 'May 15 through August 1. The Game Commission says exclusions should not be performed during that maternity season.',
    sourceName: 'Pennsylvania Game Commission, Acceptable Management Practices for Bat Control',
    sourceUrl: 'https://www.pa.gov/content/dam/copapwp-pagov/en/pgc/documents/wildlife/wildlifespecies/bats/documents/acceptable%20management%20practices%20for%20bat%20control%20activities%20in%20structures%20a%20guide%20for%20nuisance%20wildlife%20control%20operators.pdf'
  },
  {
    name: 'South Carolina',
    window: 'May through mid-July. SCDNR recommends not excluding bats then. It names March through April and August through October as the best times.',
    sourceName: 'South Carolina DNR, Bats in Buildings',
    sourceUrl: 'https://www.dnr.sc.gov/wildlife/publications/nuisance/SCbatsinbldgs.pdf'
  },
  {
    name: 'Virginia',
    window: 'May through August. Virginia DWR cautions that bats may have young still present. It does not state a prohibition.',
    sourceName: 'Virginia DWR, Nuisance Bats',
    sourceUrl: 'https://dwr.virginia.gov/wildlife/nuisance/nuisance-bats/'
  }
];

const noneFound = [
  {
    name: 'Alabama',
    sourceName: 'Outdoor Alabama, Alabama Bat Monitoring and Conservation',
    sourceUrl: 'https://outdooralabama.com/nongame-wildlife-program/alabama-bat-monitoring-and-conservation'
  },
  {
    name: 'Arkansas',
    sourceName: 'Arkansas Game and Fish Commission, Nuisance Wildlife',
    sourceUrl: 'https://www.agfc.com/education/nuisance-wildlife/'
  },
  {
    name: 'Tennessee',
    sourceName: 'Tennessee Wildlife Resources Agency, Bats',
    sourceUrl: 'https://www.tn.gov/twra/wildlife/mammals/mammals-bats.html'
  },
  {
    name: 'Texas',
    sourceName: 'Texas Parks and Wildlife, Big Brown Bat',
    sourceUrl: 'https://tpwd.texas.gov/huntwild/wild/species/bigbrown/'
  }
];

module.exports = {
  lastChecked,
  pages,
  byCode,
  legal: [florida].concat(pages.map(page => ({
    name: page.name,
    path: page.path,
    summary: page.summary,
    kindLabel: page.kindLabel,
    sourceName: page.sourceName,
    sourceUrl: page.sourceUrl
  }))),
  guidance,
  noneFound
};
