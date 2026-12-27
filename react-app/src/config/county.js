// Which county this Information app is for. The only per-county settings in
// the app besides src/data/links.js — everything else (menu, county-apps
// strip, feed reader, link tree) is shared across all the *CountyInformation
// apps and swept from TrumbullCountyInformation by
// Statehouse/scripts/sweep-county-information.py.
export const COUNTY = {
  name: "Hancock",
  /** Slug used by the OhioCounties hub and its county-apps.json ("van-wert"). */
  slug: "hancock",
  /** This app's GitHub repository name. */
  repo: "HancockCountyInformation",
};

/** Hero line label for the auditor's data vendor (Cuyahoga has a Fiscal Officer). */
export const VENDOR_LABEL = "Auditor Data Vendor";
/** Search box hint. */
export const SEARCH_PLACEHOLDER = "Search links, e.g. library, chamber, elections…";

const GH = "https://mikecostarella.github.io";

export const OHIO_COUNTIES_URL = `${GH}/OhioCounties/`;
/** The hub opened on this county's detail dialog (Apps / Media / About). */
export const HUB_COUNTY_URL = `${OHIO_COUNTIES_URL}?county=${COUNTY.slug}`;
export const MY_WEBSITE_URL = `${GH}/MyWebSite/`;
export const STATEHOUSE_HOME_URL = `${GH}/StatehouseHome/`;
export const GITHUB_REPO_URL = `https://github.com/MikeCostarella/${COUNTY.repo}`;
export const GITHUB_ACTIONS_URL = `${GITHUB_REPO_URL}/actions`;

/**
 * Built-in copy of this county's apps, used until county-apps.json loads and
 * whenever it can't be reached (offline, hub down). Same shape as the feed.
 * The live feed wins when it differs. Snapshot: 2026-12-08.
 */
export const FALLBACK_APPS = [
  { label: "Ambulance Services", kind: "Ambulance Services", href: "https://mikecostarella.github.io/OhioAmbulanceServices/#/county/hancock" },
  { label: "Cannabis Licenses", kind: "Cannabis Licenses", href: "https://mikecostarella.github.io/OhioCannabisLicenses/#/county/hancock" },
  { label: "Corrections", kind: "Corrections", href: "https://mikecostarella.github.io/OhioCorrections/#/county/hancock" },
  { label: "Courts", kind: "Courts", href: "https://mikecostarella.github.io/OhioCourts/#/county/hancock" },
  { label: "Data Centers", kind: "Data Centers", href: "https://mikecostarella.github.io/OhioDataCenters/#/county/hancock" },
  { label: "Elections", kind: "Elections", href: "https://mikecostarella.github.io/OhioElections/#/hancock" },
  { label: "Health Insurers", kind: "Health Insurers", href: "https://mikecostarella.github.io/OhioHealthInsurers/#/county/hancock/view/county" },
  { label: "Hospitals", kind: "Hospitals", href: "https://mikecostarella.github.io/OhioHospitals/#/county/hancock" },
  { label: "Income Tax", kind: "Income Tax", href: "https://mikecostarella.github.io/OhioIncomeTaxes/#/county/hancock" },
  { label: "Information", kind: "Information", href: "https://mikecostarella.github.io/HancockCountyInformation/" },
  { label: "Jurisdictions", kind: "Jurisdictions", href: "https://mikecostarella.github.io/OhioJurisdictions/#/county/hancock" },
  { label: "Liquor Permits", kind: "Liquor Permits", href: "https://mikecostarella.github.io/OhioLiquorPermits/#/county/hancock" },
  { label: "Parcels Map", kind: "Parcels", href: "https://mikecostarella.github.io/HancockCountyParcels/" },
  { label: "Public Libraries", kind: "Public Libraries", href: "https://mikecostarella.github.io/OhioLibraries/#/county/hancock" },
  { label: "School Districts", kind: "School Districts", href: "https://mikecostarella.github.io/OhioSchoolDistricts/#/county/hancock" },
  { label: "Schools", kind: "Schools", href: "https://mikecostarella.github.io/OhioSchools/#/county/hancock" },
  { label: "Sports Venues", kind: "Sports Venues", href: "https://mikecostarella.github.io/OhioSportsVenues/#/county/hancock" },
  { label: "State Vendors", kind: "State Vendors", href: "https://mikecostarella.github.io/OhioStateVendors/#/county/hancock/view/county" },
  { label: "Voters", kind: "Voters", href: "https://mikecostarella.github.io/HancockCountyVoters/" }
];
