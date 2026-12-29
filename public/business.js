"use strict";
(() => {
  const locations = [
    { id: "ghaziabad", name: "Ghaziabad", image: "6.webp", description: "Explore illustrative residential, commercial, industrial and agricultural examples across Ghaziabad district." },
    { id: "wave-city", name: "Wave City", image: "6.webp", description: "Explore residential plot examples in Wave City." },
    { id: "madhuban-bapudham", name: "Madhuban Bapudham", image: "6.webp", description: "Explore residential plot examples in Madhuban Bapudham." },
    { id: "indirapuram", name: "Indirapuram", image: "4.webp", description: "Explore commercial and apartment examples in Indirapuram." },
    { id: "vaishali", name: "Vaishali", image: "4.webp", description: "Explore commercial plot examples in Vaishali." },
    { id: "lal-kuan-nh9", name: "Near Lal Kuan, NH-9", image: "hero.webp", description: "Explore the illustrative commercial parcel near Lal Kuan on NH-9." },
    { id: "raj-nagar-extension", name: "Raj Nagar Extension", image: "hero.webp", description: "Explore commercial land examples in Raj Nagar Extension." },
    { id: "kavi-nagar", name: "Kavi Nagar", image: "2.webp", description: "Explore a house example in Kavi Nagar." },
    { id: "vasundhara", name: "Vasundhara", image: "11.webp", description: "Explore an independent villa example in Vasundhara." },
    { id: "dasna", name: "Dasna", image: "3.webp", description: "Explore a cottage example on the outskirts of Dasna." },
    { id: "muradnagar", name: "Near Muradnagar", image: "12.webp", description: "Explore a cottage example near Muradnagar." },
    { id: "aditya-world-city", name: "Aditya World City", image: "4.webp", description: "Explore an apartment example in Aditya World City." },
    { id: "siddharth-vihar", name: "Siddharth Vihar", image: "13.webp", description: "Explore an apartment example in Siddharth Vihar." },
    { id: "bhojpur-modinagar", name: "Bhojpur, Modinagar", image: "5.webp", description: "Explore an agricultural parcel example near Bhojpur in Modinagar." },
    { id: "niwari", name: "Niwari, Ghaziabad district", image: "14.webp", description: "Explore a farmland example near Niwari." },
    { id: "sahibabad", name: "Sahibabad Industrial Area", image: "hero.webp", description: "Enquire about illustrative industrial plots, sheds and factories around Sahibabad Industrial Area." },
    { id: "noida", name: "Noida", image: "6.webp", description: "Explore residential plots, independent homes, builder flats and industrial property options across Noida." },
    { id: "yamuna-expressway", name: "Yamuna Expressway", image: "hero.webp", description: "Explore land parcels and property opportunities along the Yamuna Expressway corridor." },
    { id: "noida-extension", name: "Noida Extension", image: "hero.webp", description: "Discover residential options, builder flats and homes in Noida Extension." },
    { id: "greater-noida", name: "Greater Noida", image: "7.webp", description: "Explore residential plots, industrial properties and independent homes across Greater Noida." },
    { id: "new-noida", name: "New Noida", image: "hero.webp", description: "Discuss your land and property requirements with our team for the New Noida region." },
    { id: "baghpat", name: "Baghpat", image: "5.webp", description: "Explore agricultural land parcels and other property options in the Baghpat region." },
  ];
  const categories = [
    { id: "kothis", name: "Kothis", detail: "Premium independent living", image: "2.webp" },
    { id: "built-up-houses", name: "Built-Up Houses", detail: "Homes for everyday living", image: "2.webp" },
    { id: "residential-plots", name: "Residential Plots", detail: "Build your dream home", image: "0.webp" },
    { id: "industrial-plots", name: "Industrial Plots", detail: "Space for business expansion", image: "hero.webp" },
    { id: "industrial-sheds", name: "Industrial Sheds", detail: "Flexible industrial spaces", image: "hero.webp" },
    { id: "factories", name: "Factories", detail: "Manufacturing and production facilities", image: "hero.webp" },
    { id: "builder-flats", name: "Builder Flats", detail: "Modern residential living", image: "4.webp" },
    { id: "kissan-quota-plots-5-6-7", name: "5%, 6% & 7% Kissan Quota Plots", detail: "Explore farmer quota plot options", image: "0.webp" },
    { id: "agricultural-land-parcels", name: "Agricultural Land Parcels", detail: "Land for agricultural purposes", image: "5.webp" },
  ];
  const projectAreas = [
    { name: "Wave City", locationId: "wave-city", image: "6.webp", alt: "Illustrative NCR street, not a location-specific photograph", description: "Explore property options in Wave City." },
    { name: "Aditya World City", locationId: "aditya-world-city", image: "4.webp", alt: "Illustrative apartment community, not an Aditya World City photograph", description: "Explore property options in Aditya World City." },
    { name: "Sun City", anchor: "sun-city-enquiry", image: "11.webp", alt: "Illustrative home, not a Sun City photograph", description: "No dedicated Sun City page is listed. Send a general enquiry and mention Sun City." },
    { name: "Yamuna Expressway", locationId: "yamuna-expressway", image: "0.webp", alt: "Illustrative plotted land beside a road, not a Yamuna Expressway photograph", description: "Explore property options along the Yamuna Expressway." },
  ];
  const locationsById = new Map(locations.map((location) => [location.id, location]));
  const categoriesById = new Map(categories.map((category) => [category.id, category]));
  const officialLocations = locations.map(({ id, name }) => ({ id, name }));
  const businessDescription = "Helping buyers, sellers and investors explore residential, industrial and agricultural properties since 1994.";
  let filterState = { location: "", type: "", budget: "", min: "", max: "", search: "" };

  const slugify = (value) => String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const basePath = () => {
    const base = document.querySelector("base");
    return base ? new URL(base.href).pathname : "/";
  };
  const assetUrl = (file) => `${basePath()}assets/${file}`;
  const toPropertiesUrl = (values = {}) => {
    const params = new URLSearchParams();
    if (values.location) params.set("locationId", values.location);
    if (values.type) params.set("typeId", values.type);
    if (values.budget) params.set("budgetId", values.budget);
    if (values.enquiry) params.set("enquiry", values.enquiry);
    const query = params.toString();
    return `${basePath()}properties/${query ? `?${query}` : ""}`;
  };
  const toContactUrl = (values = {}) => {
    const params = new URLSearchParams();
    if (values.location) params.set("location", values.location);
    if (values.type) params.set("type", values.type);
    params.set("enquiry", "general");
    return `${basePath()}contact/?${params}#enquiry`;
  };
  const projectAreaUrl = (area) => area.locationId
    ? toPropertiesUrl({ location: area.locationId })
    : `${basePath()}#${area.anchor}`;
  const projectsDropdown = (className) => {
    const details = element("details", className);
    details.append(element("summary", "", "Projects"));
    const options = element("div", "drop ga-project-options");
    projectAreas.forEach((area) => options.append(link(area.name, projectAreaUrl(area))));
    details.append(options);
    return details;
  };
  function updatePrimaryNavigation() {
    const nav = document.querySelector("header nav");
    if (!nav || nav.dataset.gaPrimary === "true") return;
    const originalItems = [...nav.children];
    const home = originalItems.find((item) => item.matches("a") && item.textContent.trim() === "Home");
    const about = originalItems.find((item) => item.matches("a") && item.textContent.trim() === "About");
    if (!home || !about) return;

    originalItems
      .filter((item) => item !== home && item !== about)
      .forEach((item) => item.classList.add("ga-legacy-nav-item"));
    const more = element("details", "ga-nav-dropdown ga-more-nav");
    more.append(element("summary", "", "Explore"));
    const panel = element("div", "drop ga-more-panel");
    const groups = element("div", "ga-explore-groups");
    const addGroup = (title, items) => {
      const group = element("section", "ga-explore-group");
      group.append(element("h3", "", title));
      items.forEach(([label, href]) => group.append(link(label, href)));
      groups.append(group);
    };
    addGroup("Properties", [
      ["All Properties", `${basePath()}properties/`],
      ...categories.map(({ id, name }) => [name, toPropertiesUrl({ type: id })]),
    ]);
    addGroup("Areas", [
      ["All Areas", `${basePath()}areas/`],
      ...projectAreas.map((area) => [area.name, projectAreaUrl(area)]),
    ]);
    addGroup("Services and resources", [
      ["Services", `${basePath()}services/`],
      ["Blogs", `${basePath()}guides/`],
      ["Reviews", `${basePath()}about/#reviews`],
      ["FAQs", `${basePath()}faqs/`],
      ["EMI calculator", `${basePath()}calculators/`],
      ["Area converter", `${basePath()}calculators/?tool=area`],
    ]);
    panel.append(groups);
    more.append(panel);

    nav.append(
      projectsDropdown("ga-nav-dropdown ga-project-nav"),
      link("Blogs", `${basePath()}guides/`),
      link("NRI", `${basePath()}#nri-enquiry`),
      link("Career", `${basePath()}#career-enquiry`),
      link("Customer Review", `${basePath()}about/#reviews`),
      more,
    );
    nav.classList.add("ga-primary-navigation");
    nav.setAttribute("aria-label", "Primary navigation");
    nav.dataset.gaPrimary = "true";

    const contact = document.querySelector("header .btn.desktop");
    const contactText = [...(contact?.childNodes || [])].find((node) => node.nodeType === Node.TEXT_NODE);
    if (contactText) contactText.nodeValue = "Contact ";
  }
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const imageNode = (source, alt, className, width = 640, height = 420) => {
    const image = element("img", className);
    image.src = source.startsWith("assets/")
      ? `${basePath()}${source}`
      : `${basePath()}image/${encodeURIComponent(source)}`;
    image.alt = alt;
    image.width = width;
    image.height = height;
    image.loading = "lazy";
    image.decoding = "async";
    return image;
  };
  const link = (text, href, className) => {
    const node = element("a", className, text);
    node.href = href;
    if (href.startsWith("https://maps.app.goo.gl/")) {
      node.target = "_blank";
      node.rel = "noopener noreferrer";
    }
    return node;
  };
  const updateMeta = (selector, attribute, value) => {
    let node = document.head.querySelector(selector);
    if (!node) {
      node = document.createElement("meta");
      const [key, name] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1);
      node.setAttribute(key, name);
      document.head.append(node);
    }
    node.setAttribute(attribute, value);
  };

  function pageMetadata() {
    const route = document.querySelector("#config")?.textContent;
    let routeName = "";
    try {
      routeName = route ? JSON.parse(route).route : "";
    } catch (error) {
      console.warn("Choudhary & Jha Associates page metadata could not read the page route.", error);
    }
    const paths = {
      "": ["Choudhary & Jha Associates | Properties & Builders", "Explore illustrative homes, residential and commercial plots, industrial properties and agricultural land across Ghaziabad and nearby service areas."],
      properties: ["Properties | Choudhary & Jha Associates", "Explore illustrative property examples and enquire about residential, industrial and agricultural property options across our service locations."],
      areas: ["Areas We Serve | Choudhary & Jha Associates", "Explore Ghaziabad district demo localities and genuine service areas including Noida, Yamuna Expressway and Greater Noida."],
      about: ["About Choudhary & Jha Associates | Properties & Builders", "Meet Choudhary & Jha Associates, a Ghaziabad-based real estate and construction company established in 1994."],
      services: ["Real Estate Services | Choudhary & Jha Associates", "Explore our residential, industrial, Kissan Quota Plot and agricultural property services, plus buying, selling and construction enquiries."],
      contact: ["Contact Choudhary & Jha Associates | Ghaziabad", "Contact Choudhary & Jha Associates in Wave City, Ghaziabad, to discuss property enquiries, visits, selling or construction."],
      faqs: ["FAQs | Choudhary & Jha Associates", "Answers to common questions about Choudhary & Jha Associates property categories, service locations and enquiries."],
    };
    const [title, description] = paths[routeName] || [`${document.title.split("|")[0].trim()} | Choudhary & Jha Associates`, businessDescription];
    document.title = title;
    updateMeta('meta[name="description"]', "content", description);
    updateMeta('meta[property="og:title"]', "content", title);
    updateMeta('meta[property="og:description"]', "content", description);
    updateMeta('meta[name="robots"]', "content", routeName === "404" ? "noindex,nofollow" : "index,follow");
    const structuredData = document.querySelector('script[type="application/ld+json"]');
    if (structuredData) {
      try {
        const data = JSON.parse(structuredData.textContent);
        data.name = "CHOUDHARY & JHA ASSOCIATES";
        data.description = "Properties & Builders. Your Trusted Real Estate Partner.";
        data.foundingDate = "1994";
        data.areaServed = officialLocations.map(({ name }) => ({ "@type": "AdministrativeArea", name }));
        structuredData.textContent = JSON.stringify(data);
      } catch (error) {
        console.warn("Choudhary & Jha Associates structured data could not be updated.", error);
      }
    }
  }

  function brandLink(anchor) {
    if (!anchor || anchor.dataset.gaBrand === "true") return;
    const oldLogo = anchor.querySelector(".logo__mark");
    const logo = element("img", "logo__mark official-logo");
    logo.src = "/image/Choudhary%20%26%20Jha%20Associates%20Logo.jpeg";
    logo.alt = "";
    logo.width = 65;
    logo.height = 65;
    logo.loading = "eager";
    logo.decoding = "async";
    anchor.replaceChildren();
    anchor.append(logo);
    if (oldLogo) oldLogo.remove();
    const copy = element("span", "ga-brand-copy");
    copy.append(element("strong", "", "CHOUDHARY & JHA ASSOCIATES"), element("small", "", "Properties & Builders"));
    anchor.append(copy);
    anchor.dataset.gaBrand = "true";
    anchor.setAttribute("aria-label", "CHOUDHARY & JHA ASSOCIATES — Properties & Builders");
  }

  function updateBranding() {
    document.querySelectorAll("header .logo, footer .logo").forEach(brandLink);
    const preloader = document.querySelector(".home-preloader__content");
    if (preloader && preloader.dataset.gaBrand !== "true") {
      const name = preloader.querySelector(".home-preloader__name");
      const rule = preloader.querySelector(".home-preloader__rule");
      if (name) name.textContent = "CHOUDHARY & JHA ASSOCIATES";
      const subtitle = element("p", "home-preloader__subtitle", "Properties & Builders");
      if (rule) rule.before(subtitle);
      preloader.dataset.gaBrand = "true";
    }
    const footer = document.querySelector("footer .wrap");
    const description = footer?.querySelector(":scope > p:not(.ga-tagline)");
    if (description) {
      if (!footer.querySelector(".ga-tagline")) description.before(element("p", "ga-tagline", "Your Trusted Real Estate Partner"));
      if (description.textContent !== businessDescription) description.textContent = businessDescription;
    }
  }

  function addStyle() {
    if (document.getElementById("ga-business-styles")) return;
    const style = element("style");
    style.id = "ga-business-styles";
    style.textContent = `
      .ga-brand-copy{display:flex;flex-direction:column;align-items:flex-start;gap:1px;line-height:1.08;letter-spacing:0}
      .logo.official-brand .official-logo,.official-logo{width:65px;height:65px;object-fit:contain;object-position:center;display:block;flex:none;border:0;border-radius:0;box-shadow:none;background:transparent}
      header .logo__mark.official-logo{width:65px;height:65px}
      footer .logo__mark.official-logo{width:80px;height:80px}
      .home-preloader__logo.official-logo{width:120px;height:120px}
      .ga-brand-copy strong{font:500 19px/1.05 Newsreader,Georgia,serif;letter-spacing:-.02em}
      .ga-brand-copy small{color:inherit;font:500 11px/1.25 Manrope,Arial,sans-serif;letter-spacing:.055em;opacity:.82}
      footer .ga-brand-copy strong{font-size:17px}
      footer .ga-tagline{margin:12px 0 0;font:500 13px/1.5 Manrope,Arial,sans-serif;letter-spacing:.02em;color:#d4c39d}
      .home-preloader__subtitle{margin:5px 0 0;color:#d4c39d;font:500 12px/1.4 Manrope,Arial,sans-serif;letter-spacing:.14em}
      .home-preloader__rule{margin-top:13px}
      .ga-category-links{display:grid;grid-template-columns:1fr;gap:0}
      .ga-category-previews{position:relative;min-height:320px;overflow:hidden;border-radius:8px}
      .ga-category-preview{position:absolute;inset:0;opacity:0;transition:opacity .3s ease}
      .ga-category-preview.is-active{opacity:1}
      .ga-category-preview img{width:100%;height:100%;object-fit:cover}
      .ga-category-links .line{min-height:62px;gap:14px}
      .ga-category-links .line > span{flex:none}
      .ga-category-links .line > span:last-child{min-width:0;flex:1}
      .ga-category-links .ga-category-name{display:block;overflow-wrap:anywhere}
      .ga-category-links .line small{margin-top:2px}
      .ga-category-mobile-image{display:none}
      .ga-location-tabs{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;padding:4px 2px 10px}
      .ga-location-tabs button{flex:none;white-space:nowrap;min-height:44px;padding:0 12px;border-radius:4px}
      .ga-location-tabs button[aria-pressed="true"],.ga-filter-types button[aria-pressed="true"]{background:var(--ink);color:var(--paper)}
      .ga-location-panel img{width:100%;height:auto;object-fit:cover;border-radius:8px;aspect-ratio:1.28}
      .ga-location-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
      .ga-area-cards .ga-area-card{padding:24px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-area-card img{display:block;width:100%;aspect-ratio:1.5;object-fit:cover;border-radius:6px;margin-bottom:16px}
      .ga-area-card h3{margin:0 0 8px}
      .ga-area-card p{margin-bottom:18px}
      .ga-service-group{padding:22px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-service-group h3{margin:0 0 12px}
      .ga-service-group a{display:block;padding:6px 0}
      .ga-filter-panel{display:grid;gap:16px;padding:20px}
      .ga-filter-panel label{display:grid;gap:7px}
      .ga-filter-panel select,.ga-filter-panel input{width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--line);border-radius:4px;background:white;color:var(--ink)}
      .ga-filter-types{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .ga-filter-types button{min-height:44px;padding:8px 10px;border:1px solid var(--line);border-radius:4px;text-align:left;line-height:1.35}
      .ga-filter-range{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .ga-empty-state{margin:24px 0;padding:32px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-empty-state h2{font-size:clamp(25px,3vw,34px);margin:0 0 10px}
      .ga-empty-state p{margin:0 0 18px}
      .ga-footer-columns{grid-template-columns:repeat(4,minmax(0,1fr))}
      .ga-footer-group h3{font:600 13px/1.4 Manrope,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;margin:0 0 14px;color:#d4c39d}
      .ga-footer-group a{overflow-wrap:anywhere}
      .ga-primary-navigation{flex:1;justify-content:center;gap:clamp(7px,.8vw,13px);min-width:0}
      .ga-primary-navigation>a,.ga-primary-navigation>details>summary{font-size:clamp(12px,.9vw,14px);font-weight:700;white-space:nowrap}
      .ga-primary-navigation>.ga-legacy-nav-item{display:none!important}
      .ga-nav-dropdown{position:relative}
      .ga-nav-dropdown>summary{display:flex;align-items:center;gap:7px;list-style:none;cursor:pointer}
      .ga-nav-dropdown>summary::-webkit-details-marker{display:none}
      .ga-nav-dropdown>summary:after{content:"";width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg);margin-top:-4px}
      .ga-nav-dropdown[open]>summary:after{transform:rotate(225deg);margin-top:4px}
      .ga-nav-dropdown>summary:focus-visible,.ga-mobile-primary a:focus-visible,.ga-mobile-primary summary:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
      .ga-nav-dropdown>.ga-project-options,.ga-nav-dropdown>.ga-more-panel{display:none;top:calc(100% + 14px);z-index:30}
      .ga-nav-dropdown[open]>.ga-project-options,.ga-nav-dropdown[open]>.ga-more-panel{display:grid}
      .ga-nav-dropdown>.ga-project-options{min-width:230px}
      .ga-nav-dropdown>.ga-more-panel{min-width:min(640px,82vw);white-space:normal}
      .ga-explore-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
      .ga-explore-group{display:grid;align-content:start;gap:4px;min-width:0}
      .ga-explore-group h3{margin:0 0 8px;font:600 12px/1.4 Manrope,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase}
      .ga-explore-group a{padding:7px 0;font-size:13px}
      .ga-mobile-primary{margin:8px 0 16px;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
      .ga-mobile-primary h3{margin:0 0 12px;font:600 12px/1.4 Manrope,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase}
      .ga-mobile-primary ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;list-style:none;margin:0;padding:0}
      .ga-mobile-primary li{min-width:0}
      .ga-mobile-primary ul>li>a,.ga-mobile-projects>summary{display:flex;align-items:center;min-height:46px;padding:9px 12px;border:1px solid var(--line);border-radius:5px;background:#fff;color:var(--ink);font-weight:700;text-decoration:none}
      .ga-mobile-projects>summary{list-style:none;cursor:pointer}
      .ga-mobile-projects>summary::-webkit-details-marker{display:none}
      .ga-mobile-projects>.ga-project-options{position:static;display:none;min-width:0;padding:6px 0;border:0;box-shadow:none;background:transparent}
      .ga-mobile-projects[open]>.ga-project-options{display:grid}
      .ga-mobile-projects>.ga-project-options a{padding:10px 12px}
      .ga-project-directory{padding-block:clamp(40px,5vw,64px);border-bottom:1px solid var(--line)}
      .ga-project-directory__eyebrow{margin:0 0 10px;color:var(--dim);font:700 12px/1.4 Manrope,Arial,sans-serif;letter-spacing:.13em;text-transform:uppercase}
      .ga-project-directory__intro{max-width:740px;margin-bottom:20px}
      .ga-project-directory__intro h2{margin:0 0 10px}
      .ga-project-directory__intro>p:last-child{max-width:66ch;margin-bottom:0;color:var(--dim);line-height:1.55}
      .ga-storefront-feature{display:grid;position:static;grid-template-columns:minmax(0,220px) minmax(0,1fr);align-items:center;gap:22px;margin:20px 0 30px;padding:16px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-storefront-feature figure{margin:0}
      .ga-storefront-feature img{display:block;width:100%;height:150px;object-fit:cover;object-position:center 48%;border-radius:5px}
      .ga-image-caption{margin:8px 0 0;color:var(--dim);font-size:12px;line-height:1.45}
      .ga-storefront-feature h3{margin:0 0 8px}
      .ga-storefront-feature p{margin:0 0 12px;max-width:64ch;color:var(--dim);line-height:1.55}
      .ga-project-locations{margin:22px 0 38px}
      .ga-project-locations>h3,.ga-project-groups h3,.ga-project-enquiries h3{margin:0 0 16px}
      .ga-project-location-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
      .ga-project-location-card,.ga-project-group,.ga-project-enquiry{min-width:0;padding:22px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-project-location-card{display:flex;flex-direction:column;align-items:flex-start}
      .ga-project-location-card>img{display:block;width:100%;height:112px;object-fit:cover;border-radius:5px;margin:0 0 14px}
      .ga-project-location-card h4{margin:0 0 8px;font:500 22px/1.2 Newsreader,Georgia,serif}
      .ga-project-location-card p{margin:0 0 16px;color:var(--dim);font-size:14px;line-height:1.5}
      .ga-project-location-card a{margin-top:auto;font-weight:700;text-underline-offset:4px}
      .ga-project-groups,.ga-project-enquiries{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:26px}
      .ga-project-group__heading{display:flex;align-items:center;gap:14px;margin-bottom:8px}
      .ga-project-group__heading img{width:92px;height:68px;flex:none;object-fit:cover;border-radius:5px}
      .ga-project-group__heading h3{margin:0}
      .ga-project-name-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 22px;list-style:none;margin:0;padding:0}
      .ga-project-name-list li{padding:9px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.45}
      .ga-project-enquiries{margin-top:18px}
      .ga-project-enquiry{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:start;gap:16px}
      .ga-project-enquiry>img{width:104px;height:92px;object-fit:cover;border-radius:5px}
      .ga-project-enquiry__copy h3{margin:0 0 8px}
      .ga-project-enquiry p{margin:0 0 12px;color:var(--dim);line-height:1.55}
      .ga-project-enquiry a{font-weight:700;text-underline-offset:4px}
      .ga-project-image-note{margin:10px 0 0;color:var(--dim);font-size:12px;line-height:1.45}
      .ga-about-identity{display:grid;grid-template-columns:minmax(0,1fr) minmax(210px,300px);align-items:center;gap:clamp(24px,5vw,56px);margin:28px 0;padding:24px;border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-about-identity h2{margin:0 0 12px}
      .ga-about-identity p{max-width:62ch;color:var(--dim);line-height:1.65}
      .ga-owner-portrait,.ga-about-artwork{margin:0}
      .ga-owner-portrait img{display:block;width:100%;aspect-ratio:1;object-fit:cover;object-position:center 28%;border-radius:6px}
      .ga-home-owner{display:grid;grid-template-columns:minmax(180px,260px) minmax(0,1fr);align-items:center;gap:clamp(24px,5vw,56px);margin:28px auto;padding:clamp(18px,3vw,32px);border:1px solid var(--line);border-radius:8px;background:#fff}
      .ga-home-owner__portrait{width:min(100%,260px);margin:0}
      .ga-home-owner__portrait img{display:block;width:100%;aspect-ratio:1;object-fit:cover;object-position:center 28%;border-radius:6px}
      .ga-home-owner__copy .ga-home-owner__eyebrow{margin:0 0 8px;color:var(--dim);font:700 12px/1.4 Manrope,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase}
      .ga-home-owner__copy h2{margin:0 0 12px}
      .ga-home-owner__copy p:last-child{max-width:62ch;margin:0;color:var(--dim);line-height:1.7}
      .ga-about-artwork{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);align-items:center;gap:18px;margin:22px 0 34px;padding:16px;border:1px solid var(--line);border-radius:8px}
      .ga-about-artwork img{display:block;width:100%;height:160px;object-fit:cover;object-position:center;border-radius:5px}
      .ga-about-artwork figcaption{color:var(--dim);font-size:14px;line-height:1.55}
      .ga-contact-preferences{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0}
      .ga-contact-preferences label{display:grid;gap:5px}
      .ga-contact-preferences select{min-height:44px;padding:8px;border:1px solid var(--line);border-radius:4px;background:white;color:var(--ink)}
      .ga-desktop-category-menu{max-width:min(780px,90vw);white-space:normal}
      .ga-desktop-category-menu a{min-width:0}
      .ga-category-image-missing{background:linear-gradient(135deg,#10263a,#586572)}
      @media(max-width:760px){
        .ga-brand-copy strong{font-size:14px;letter-spacing:-.01em}
        .ga-brand-copy small{font-size:9px;letter-spacing:.03em}
        header > .wrap .logo{gap:6px;max-width:calc(100vw - 130px)}
        header .logo__mark.official-logo{width:48px;height:48px}
        footer .logo__mark.official-logo{width:80px;height:80px}
        .home-preloader__logo.official-logo{width:120px;height:120px}
        .ga-category-previews{display:none}
        .ga-category-links .line{min-height:74px;padding:8px 0}
        .ga-category-mobile-image{display:block;width:72px;height:56px;flex:none;overflow:hidden;border-radius:5px}
        .ga-category-mobile-image img{width:100%;height:100%;object-fit:cover}
        .ga-location-panel{grid-template-columns:1fr;gap:20px}
        .ga-location-panel img{aspect-ratio:1.5}
        .ga-area-cards{grid-template-columns:1fr}
        .ga-explore-groups{grid-template-columns:repeat(2,minmax(0,1fr))}
        .ga-footer-columns{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 20px}
        .ga-project-location-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
        .ga-project-location-card,.ga-project-group,.ga-project-enquiry{padding:18px}
        .ga-storefront-feature{grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:16px}
        .ga-about-identity{grid-template-columns:minmax(0,1fr) minmax(150px,220px);gap:20px;padding:18px}
        .ga-home-owner{grid-template-columns:1fr;gap:20px}
        .ga-home-owner__portrait{width:min(100%,280px);justify-self:center}
        .ga-about-artwork{grid-template-columns:minmax(0,200px) minmax(0,1fr)}
        .ga-contact-preferences{grid-template-columns:1fr}
        .inner > .actions{align-items:stretch}
        .inner > .actions > *{flex:1 1 190px}
        .ga-filter-types{grid-template-columns:1fr}
      }
      @media(max-width:600px){.ga-storefront-feature{grid-template-columns:1fr;gap:16px}.ga-storefront-feature img{height:180px}.ga-project-location-grid,.ga-project-groups,.ga-project-enquiries{grid-template-columns:1fr}.ga-project-location-card{display:grid;grid-template-columns:88px minmax(0,1fr);column-gap:16px;row-gap:6px;align-items:start}.ga-project-location-card img{grid-column:1;grid-row:1 / span 3;width:88px;height:88px;margin:0}.ga-project-location-card h4,.ga-project-location-card p,.ga-project-location-card a{grid-column:2;min-width:0;margin:0;overflow-wrap:break-word}.ga-project-location-card a{margin-top:4px}.ga-project-enquiry{grid-template-columns:88px minmax(0,1fr);gap:14px}.ga-project-enquiry img{width:88px;height:88px}}
      @media(max-width:600px){.ga-project-enquiry__copy{display:contents}.ga-project-enquiry img{grid-column:1;grid-row:1}.ga-project-enquiry__copy h3{grid-column:2;grid-row:1;align-self:center;margin:0}.ga-project-enquiry__copy p,.ga-project-enquiry__copy a{grid-column:1 / -1;margin:0}}
      @media(max-width:380px){.ga-project-location-card{grid-template-columns:72px minmax(0,1fr);column-gap:12px}.ga-project-location-card img{width:72px;height:72px}}

      @media(max-width:380px){
        header > .wrap .logo{max-width:calc(100vw - 112px)}
        header .logo__mark.official-logo{width:48px;height:48px}
        .ga-brand-copy strong{font-size:12px}
        .ga-brand-copy small{font-size:8px}
        .ga-footer-columns{grid-template-columns:1fr}
        .ga-project-location-grid,.ga-project-groups,.ga-project-enquiries{grid-template-columns:1fr}
        .ga-project-name-list{grid-template-columns:1fr}
        .ga-storefront-feature,.ga-about-identity,.ga-about-artwork{grid-template-columns:1fr}
        .ga-storefront-feature img{height:170px}
        .ga-owner-portrait{max-width:240px}
        .ga-about-artwork img{height:auto;max-height:190px}
        .ga-project-enquiry{grid-template-columns:88px minmax(0,1fr)}
        .ga-project-enquiry>img{width:88px;height:82px}
      }
      @media(max-width:1180px){
        header nav.ga-primary-navigation{display:none}
        header .mobile{display:inline-flex!important}
      }
      @media(min-width:761px) and (max-width:1180px){
        .ga-project-location-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      }
    `;
    document.head.append(style);
  }

  function setSelectOptions(select, options, selectedId) {
    const fragment = document.createDocumentFragment();
    options.forEach((option, index) => {
      const node = element("option", "", option.label);
      node.value = option.value;
      if (index === 0 && !selectedId || option.value === selectedId) node.selected = true;
      fragment.append(node);
    });
    select.replaceChildren(fragment);
    select.value = selectedId || options[0].value;
  }

  function updateHeroAndSearch() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    if (hero.dataset.gaHero !== "true") {
      const eyebrow = hero.querySelector(".eyebrow");
      const heading = hero.querySelector("h1");
      const description = hero.querySelector("p");
      if (eyebrow) eyebrow.replaceChildren(
        element("span", "", "CHOUDHARY & JHA ASSOCIATES"),
        element("span", "ga-eyebrow-divider", "/"),
        element("span", "", "PROPERTIES & BUILDERS"),
        element("span", "ga-eyebrow-divider", "/"),
        element("span", "", "EST. 1994"),
      );
      if (heading) {
        heading.replaceChildren(document.createTextNode("Your Trusted"), document.createElement("br"));
        heading.append(element("em", "", "Real Estate Partner"));
      }
      if (description) description.textContent = "Explore illustrative residential, industrial and agricultural properties across Ghaziabad district and nearby service areas.";
      hero.dataset.gaHero = "true";
    }
    const selects = document.querySelectorAll(".finder select");
    if (selects.length < 3) return;
    const params = new URLSearchParams(location.search);
    const locationOptions = [{ value: "", label: "All Locations" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))];
    const categoryOptions = [{ value: "", label: "All Property Types" }, ...categories.map(({ id, name }) => ({ value: id, label: name }))];
    const oldCity = slugify(params.get("city"));
    const selectedLocation = locationsById.has(params.get("location")) ? params.get("location") : (locationsById.has(oldCity) ? oldCity : "");
    const selectedType = categoriesById.has(params.get("type")) ? params.get("type") : "";
    if (selects[0].dataset.gaOptions !== "true") {
      setSelectOptions(selects[0], locationOptions, selectedLocation);
      selects[0].dataset.gaOptions = "true";
    }
    if (selects[1].dataset.gaOptions !== "true") {
      setSelectOptions(selects[1], categoryOptions, selectedType);
      selects[1].dataset.gaOptions = "true";
    }
    const searchLink = document.querySelector(".finder a");
    const budget = selects[2];
    const updateSearchLink = () => {
      const budgetSlug = budget.selectedIndex > 0 ? `budget-${budget.selectedIndex}` : "";
      searchLink.href = toPropertiesUrl({
        location: selects[0].value,
        type: selects[1].value,
        budget: budgetSlug,
      });
    };
    [selects[0], selects[1], budget].forEach((select) => {
      if (select.dataset.gaSearchHook === "true") return;
      select.addEventListener("change", (event) => {
        updateSearchLink();
        event.stopPropagation();
      }, true);
      select.dataset.gaSearchHook = "true";
    });
    if (searchLink && searchLink.dataset.gaSearch !== "true") {
      searchLink.addEventListener("click", (event) => {
        event.preventDefault();
        location.assign(toPropertiesUrl({
          location: selects[0].value,
          type: selects[1].value,
          budget: budget.selectedIndex > 0 ? `budget-${budget.selectedIndex}` : "",
        }));
      });
      searchLink.dataset.gaSearch = "true";
    }
    updateSearchLink();
  }

  function updateCategorySection() {
    const heading = [...document.querySelectorAll("h2")].find((item) => item.textContent.trim() === "What are you looking for?");
    const section = heading?.closest("section");
    if (!heading || !section || section.dataset.gaCategories === "true") return;
    const list = heading.parentElement;
    const oldLinks = [...list.querySelectorAll("a.line")];
    const previewRoot = [...section.querySelectorAll("div")].find((node) => node.querySelectorAll(":scope > div > img").length >= 5);
    const previews = element("div", "ga-category-previews");
    categories.forEach((category, index) => {
      const frame = element("div", `ga-category-preview${index === 0 ? " is-active" : ""}`);
      const image = element("img");
      image.src = assetUrl(category.image);
      image.alt = category.image === "hero.webp" ? "Illustrative regional aerial view" : `${category.name} — illustrative image`;
      image.loading = "lazy";
      frame.append(image);
      previews.append(frame);
    });
    if (previewRoot) previewRoot.replaceWith(previews);
    const links = element("div", "ga-category-links");
    categories.forEach((category, index) => {
      const item = link("", toPropertiesUrl({ type: category.id }), "line");
      item.setAttribute("aria-label", `${String(index + 1).padStart(2, "0")} ${category.name}: ${category.detail}`);
      const number = element("span", "desktop", String(index + 1).padStart(2, "0"));
      const mobileImage = element("span", "ga-category-mobile-image");
      const image = element("img");
      image.src = assetUrl(category.image);
      image.alt = "";
      image.loading = "lazy";
      mobileImage.append(image);
      const copy = element("span");
      copy.append(element("span", "ga-category-name", category.name), element("small", "", category.detail));
      item.append(number, mobileImage, copy);
      item.addEventListener("mouseenter", () => {
        previews.querySelectorAll(".ga-category-preview").forEach((frame, position) => frame.classList.toggle("is-active", position === index));
      });
      links.append(item);
    });
    oldLinks.forEach((item) => item.remove());
    heading.after(links);
    section.dataset.gaCategories = "true";
  }

  function updateAboutSection() {
    const homeAbout = [...document.querySelectorAll("h2")].find((heading) => heading.textContent.trim() === "Local knowledge, since 1994.");
    if (homeAbout) {
      const container = homeAbout.parentElement;
      const paragraphs = container.querySelectorAll("p");
      const firstText = "Established in 1994, Choudhary & Jha Associates – Properties & Builders is a real estate and construction company based in Wave City, Ghaziabad. We help buyers, sellers and investors explore illustrative properties across Ghaziabad district while retaining genuine enquiry coverage for Noida and other service areas.";
      const secondText = "From independent Kothis and builder flats to industrial plots, factories, Kissan Quota Plots and agricultural land parcels, we help you find options that match your needs.";
      if (paragraphs[0] && paragraphs[0].textContent !== firstText) paragraphs[0].textContent = firstText;
      if (paragraphs[0] && paragraphs.length < 2) paragraphs[0].after(element("p", "", secondText));
      else if (paragraphs[1] && paragraphs[1].textContent !== secondText) paragraphs[1].textContent = secondText;
    }
    const config = readConfig();
    if (config.route !== "about") return;
    const intro = document.querySelector("main.inner > section.pair");
    if (!intro || intro.dataset.gaAbout === "true") return;
    const copy = intro.querySelector(":scope > div");
    if (!copy) return;
    copy.replaceChildren();
    copy.append(
      element("h2", "", "CHOUDHARY & JHA ASSOCIATES"),
      element("p", "ga-about-subtitle", "Properties & Builders — Your Trusted Real Estate Partner"),
      element("p", "", "Established in 1994, Choudhary & Jha Associates – Properties & Builders is a Ghaziabad-based real estate and construction company serving buyers, sellers and investors across its service locations across Uttar Pradesh."),
      element("p", "", "Our work covers residential, industrial and agricultural properties, including independent Kothis, built-up houses, residential plots, builder flats, industrial plots, sheds, factories, Kissan Quota Plots and agricultural land parcels."),
      element("p", "", "From understanding your requirements to arranging property visits, our team helps you explore your options and make informed decisions."),
    );
    const identity = element("section", "ga-about-identity");
    identity.setAttribute("aria-labelledby", "ga-about-identity-title");
    const identityCopy = element("div");
    const identityTitle = element("h2", "", "Company leadership");
    identityTitle.id = "ga-about-identity-title";
    identityCopy.append(
      identityTitle,
      element("p", "", "This portrait features the owner of Choudhary & Jha Associates. The Ghaziabad-based firm serves residential and commercial property needs across Delhi NCR."),
      link("Contact the company", toContactUrl()),
    );
    const portrait = element("figure", "ga-owner-portrait");
    portrait.append(
      imageNode("WhatsApp Image 2026-12-28 at 1.59.10 PM.jpeg", "Portrait of the owner of Choudhary & Jha Associates", "", 640, 640),
      element("figcaption", "ga-image-caption", "Owner of Choudhary & Jha Associates"),
    );
    identity.append(identityCopy, portrait);
    intro.after(identity);

    const artwork = element("figure", "ga-about-artwork");
    artwork.append(
      imageNode("WhatsApp Image 2026-12-28 at 2.05.00 PM.jpeg", "Client-supplied promotional artwork; see the Contact page for current information", "", 900, 600),
      element("figcaption", "", "Client-supplied promotional artwork. For current office and contact information, please use our Contact page."),
    );
    identity.after(artwork);
    intro.dataset.gaAbout = "true";
  }

  function updateStats() {
    document.querySelectorAll(".stats").forEach((stats) => {
      if (stats.dataset.gaStats === "true") return;
      const wrap = stats.querySelector(".wrap");
      if (!wrap) return;
      const item = element("div");
      item.append(element("h2", "", "Since 1994"), document.createTextNode("Years of Experience"));
      wrap.replaceChildren(item);
      stats.dataset.gaStats = "true";
    });
  }

  function locationPanel(locationData) {
    const panel = element("div", "pair ga-location-panel");
    const image = element("img");
    image.src = assetUrl(locationData.image);
    image.alt = `${locationData.name} — illustrative regional view`;
    image.loading = "lazy";
    const content = element("div");
    content.append(element("h3", "", locationData.name), element("p", "", locationData.description));
    const actions = element("div", "ga-location-actions");
    actions.append(
      link(`Explore ${locationData.name}`, toPropertiesUrl({ location: locationData.id }), "btn"),
      link("Enquire Now", toContactUrl({ location: locationData.id }), "text"),
    );
    content.append(actions);
    panel.append(image, content);
    return panel;
  }

  function updateLocationExplorer() {
    const heading = [...document.querySelectorAll("h2")].find((item) => item.textContent.trim() === "Where would you like to look?");
    const section = heading?.closest("section");
    if (!heading || !section || section.dataset.gaLocations === "true") return;
    const tabs = element("div", "tabs ga-location-tabs");
    const panel = locationPanel(locations[0]);
    locations.forEach((locationData, index) => {
      const tab = element("button", "", locationData.name);
      tab.type = "button";
      tab.setAttribute("aria-pressed", index === 0 ? "true" : "false");
      tab.addEventListener("click", () => {
        tabs.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", button === tab ? "true" : "false"));
        panel.replaceWith(locationPanel(locationData));
      });
      tabs.append(tab);
    });
    const compareLink = [...section.querySelectorAll("a")].find((anchor) => anchor.textContent.includes("Compare the two areas"));
    const oldTabs = section.querySelector(".tabs");
    const oldPanel = section.querySelector(".pair");
    oldTabs?.replaceWith(tabs);
    oldPanel?.replaceWith(panel);
    if (compareLink) compareLink.textContent = "Explore all locations";
    section.dataset.gaLocations = "true";
  }

  function updateAreasPage() {
    if (readConfig().route !== "areas") return;
    const main = document.querySelector("main.inner");
    const intro = main?.querySelector(":scope > section.wrap");
    if (!intro || intro.dataset.gaAreaCards === "true") return;
    const oldTitle = intro.querySelector("h2");
    if (oldTitle) oldTitle.textContent = "Explore all locations";
    const oldParagraph = intro.querySelector(":scope > p");
    if (oldParagraph) oldParagraph.textContent = "Choudhary & Jha Associates serves buyers, sellers and investors across multiple locations. Explore the regions below and share your requirements with our team.";
    const oldActions = intro.querySelector(":scope > .actions");
    oldActions?.remove();
    const cards = element("div", "grid ga-area-cards");
    locations.forEach((locationData) => {
      const card = element("article", "ga-area-card");
      const image = element("img");
      image.src = assetUrl(locationData.image);
      image.alt = `${locationData.name} — illustrative regional view`;
      image.loading = "lazy";
      card.append(image, element("h3", "", locationData.name), element("p", "", locationData.description));
      const actions = element("div", "ga-location-actions");
      actions.append(
        link("Explore", toPropertiesUrl({ location: locationData.id }), "btn"),
        link("Enquire", toContactUrl({ location: locationData.id }), "text"),
      );
      card.append(actions);
      cards.append(card);
    });
    if (oldParagraph) oldParagraph.after(cards);
    else oldTitle?.after(cards);
    intro.dataset.gaAreaCards = "true";
  }

  function updateAboutCategories() {
    if (readConfig().route !== "about") return;
    const section = document.querySelector("#gallery");
    const grid = section?.querySelector(".grid");
    if (!grid || grid.dataset.gaCategories === "true") return;
    grid.replaceChildren();
    categories.forEach((category) => {
      const card = link("", toPropertiesUrl({ type: category.id }), "photo");
      const image = element("img");
      image.src = assetUrl(category.image);
      image.alt = category.image === "hero.webp" ? "Illustrative regional aerial view" : `${category.name} — illustrative image`;
      image.loading = "lazy";
      card.append(image, document.createTextNode(category.name));
      grid.append(card);
    });
    grid.dataset.gaCategories = "true";
  }

  function updateServices() {
    if (readConfig().route !== "services") return;
    const main = document.querySelector("main.inner");
    if (!main || main.querySelector(".ga-service-groups")) return;
    const groups = [
      ["Residential Properties", ["kothis", "built-up-houses", "residential-plots", "builder-flats"]],
      ["Industrial Properties", ["industrial-plots", "industrial-sheds", "factories"]],
      ["Specialised Plots", ["kissan-quota-plots-5-6-7"]],
      ["Agricultural Properties", ["agricultural-land-parcels"]],
    ];
    const section = element("section", "wrap ga-service-groups");
    section.append(element("h2", "", "Property categories"));
    const grid = element("div", "grid");
    groups.forEach(([title, ids]) => {
      const group = element("div", "ga-service-group");
      group.append(element("h3", "", title));
      ids.forEach((id) => {
        const category = categoriesById.get(id);
        group.append(link(category.name, toPropertiesUrl({ type: id })));
      });
      grid.append(group);
    });
    section.append(grid);
    const heading = main.querySelector(":scope > h1");
    (heading || main.firstElementChild)?.after(section);
  }

  function faqAnswer(question) {
    const answers = {
      "Which areas do you cover?": "Our Ghaziabad-area demo examples cover localities across Ghaziabad district. We also retain genuine enquiry coverage for Noida, Yamuna Expressway, Greater Noida and nearby service areas.",
      "What types of properties do you deal in?": "We deal in Kothis, built-up houses, residential plots, industrial plots, sheds, factories, builder flats, 5%, 6% and 7% Kissan Quota Plots, and agricultural land parcels.",
      "Do you deal in Kissan Quota Plots?": "Yes, we handle enquiries for 5%, 6% and 7% Kissan Quota Plots. Contact our team to discuss available options and property-specific details.",
      "Do you deal in industrial properties?": "Yes, we handle enquiries for industrial plots, sheds and factories. Share your preferred location, required area and budget with our team.",
      "Do you deal in agricultural land?": "Yes, we help clients explore agricultural land parcels based on their location, area and intended use.",
    };
    return answers[question];
  }

  function updateFaqs() {
    document.querySelectorAll(".faq details").forEach((detail) => {
      const summary = detail.querySelector("summary");
      if (!summary) return;
      let question = summary.childNodes[0]?.textContent?.trim() || summary.textContent.trim();
      if (question === "What types of property can I ask about?") {
        summary.childNodes[0].textContent = "What types of properties do you deal in?";
        question = "What types of properties do you deal in?";
      }
      const answer = faqAnswer(question);
      const paragraph = detail.querySelector("p");
      if (answer && paragraph && paragraph.textContent !== answer) paragraph.textContent = answer;
    });
    const faqSection = document.querySelector("main .faq");
    if (!faqSection || faqSection.dataset.gaFaqs === "true") return;
    const firstDetails = faqSection.querySelector("details");
    if (!firstDetails) return;
    const parent = firstDetails.parentElement;
    ["Do you deal in Kissan Quota Plots?", "Do you deal in industrial properties?", "Do you deal in agricultural land?"].forEach((question) => {
      if ([...parent.querySelectorAll("summary")].some((summary) => summary.textContent.trim().startsWith(question))) return;
      const detail = element("details");
      const summary = element("summary", "", question);
      detail.append(summary, element("p", "", faqAnswer(question)));
      parent.append(detail);
    });
    faqSection.dataset.gaFaqs = "true";
  }

  function footerLinks() {
    const footer = document.querySelector("footer");
    const grid = footer?.querySelector(".wrap > .grid");
    if (!grid || grid.dataset.gaLinks === "true") return;
    const groups = [
      ["Projects", [
        ["Project names and locations", `${basePath()}#projects`],
        ...projectAreas.map((area) => [area.name, projectAreaUrl(area)]),
      ]],
      ["Properties", [
        ["All Properties", "properties/"],
        ...categories.map(({ id, name }) => [name, toPropertiesUrl({ type: id })]),
      ]],
      ["Areas We Serve", [
        ["All Areas", "areas/"],
        ...locations.map(({ id, name }) => [name, toPropertiesUrl({ location: id })]),
      ]],
      ["Quick Links & Resources", [
        ["Home", basePath()], ["About", "about/"], ["Blogs", "guides/"],
        ["NRI", `${basePath()}#nri-enquiry`], ["Career", `${basePath()}#career-enquiry`],
        ["Customer Review", "about/#reviews"], ["Contact", "contact/"],
        ["Services", "services/"], ["Areas", "areas/"],
        ["EMI calculator", "calculators/"], ["Area converter", "calculators/?tool=area"],
        ["FAQs", "faqs/"], ["Privacy Policy", "privacy/"], ["Terms and Conditions", "terms/"],
      ]],
      ["Contact", [
        ["Contact", "contact/"], ["08851888153", "tel:08851888153"],
        ["View on Google Maps", "https://maps.app.goo.gl/Awn9ffU9f8sU2kV87"],
      ]],
    ];
    grid.replaceChildren();
    grid.classList.add("ga-footer-columns");
    groups.forEach(([title, items]) => {
      const column = element("div", "ga-footer-group");
      column.append(element("h3", "", title));
      items.forEach(([text, href]) => column.append(link(text, href)));
      if (title === "Contact") {
        const address = element("p", "", "3rd Floor, Wave Galleria, 13, Wave City Marg, Wave City, Ghaziabad, Uttar Pradesh 201015");
        column.append(address);
      }
      grid.append(column);
    });
    grid.dataset.gaLinks = "true";
  }

  function patchMenus() {
    document.querySelectorAll('dialog,[role="dialog"]').forEach((dialog) => {
      const heading = dialog.querySelector("h2,h3");
      if (heading?.textContent.trim() === "Menu") {
        const body = [...dialog.children].find((child) => child !== heading.parentElement && child.querySelector("a"));
        if (body && body.dataset.gaMenu !== "true") {
          body.querySelectorAll('a[href*="residential-plots"],a[href*="commercial-land-and-plots"],a[href*="houses-and-villas"],a[href*="cottages"],a[href*="flats-and-apartments"],a[href*="agricultural-land"]').forEach((anchor) => anchor.remove());
          const primary = element("section", "ga-mobile-primary");
          primary.setAttribute("aria-label", "Primary navigation");
          primary.append(element("h3", "", "Quick links"));
          const primaryList = element("ul");
          const primaryItems = [
            ["Home", basePath()],
            ["About", `${basePath()}about/`],
            ["Blogs", `${basePath()}guides/`],
            ["NRI", `${basePath()}#nri-enquiry`],
            ["Career", `${basePath()}#career-enquiry`],
            ["Customer Review", `${basePath()}about/#reviews`],
            ["Contact", `${basePath()}contact/`],
          ];
          primaryItems.slice(0, 2).forEach(([label, href]) => {
            const item = element("li");
            item.append(link(label, href));
            primaryList.append(item);
          });
          const projectItem = element("li");
          projectItem.append(projectsDropdown("ga-mobile-projects"));
          primaryList.append(projectItem);
          primaryItems.slice(2).forEach(([label, href]) => {
            const item = element("li");
            item.append(link(label, href));
            primaryList.append(item);
          });
          primary.append(primaryList);
          const oldHome = [...body.querySelectorAll("a")].find((anchor) => anchor.textContent.trim() === "Home");
          if (oldHome) oldHome.before(primary);
          else body.prepend(primary);
          const movedLabels = new Set(["home", "about", "contact", "guides", "blog & guides", "reviews"]);
          [...body.querySelectorAll("a")].forEach((anchor) => {
            if (!anchor.closest(".ga-mobile-primary") && movedLabels.has(anchor.textContent.trim().toLowerCase())) anchor.remove();
          });
          const anchor = [...body.querySelectorAll("a")].find((item) => item.textContent.toLowerCase().includes("list your property"));
          const categoryLinks = document.createDocumentFragment();
          categories.forEach((category) => categoryLinks.append(link(category.name, toPropertiesUrl({ type: category.id }))));
          if (anchor) anchor.after(categoryLinks);
          else body.append(categoryLinks);
          body.dataset.gaMenu = "true";
        }
      }
    });
    document.querySelectorAll("nav .drop").forEach((drop) => {
      const trigger = drop.parentElement?.querySelector("button");
      if (!trigger?.textContent.trim().startsWith("Properties") || drop.dataset.gaCategories === "true") return;
      drop.replaceChildren(link("All Properties", `${basePath()}properties/`));
      categories.forEach((category) => drop.append(link(category.name, toPropertiesUrl({ type: category.id }))));
      drop.classList.add("ga-desktop-category-menu");
      drop.dataset.gaCategories = "true";
    });
  }

  function readConfig() {
    try {
      return JSON.parse(document.querySelector("#config")?.textContent || "{}");
    } catch (error) {
      console.warn("Choudhary & Jha Associates property data could not be read.", error);
      return {};
    }
  }

  function listingCategory(item) {
    const type = String(item.type || "").toLowerCase();
    if (type === "residential plot") return "residential-plots";
    if (type === "agricultural land") return "agricultural-land-parcels";
    if (type === "house / villa" && item.basis === "built-up") return "built-up-houses";
    if (type === "flat / apartment" || /apartment/.test(String(item.name || "").toLowerCase())) return "builder-flats";
    return "";
  }

  function dataForListings() {
    const items = readConfig().list || [];
    const bySlug = new Map(items.map((item) => [item.slug, item]));
    document.querySelectorAll("main article.card").forEach((card) => {
      const anchor = card.querySelector('a[href*="properties/"]');
      const slug = anchor?.getAttribute("href")?.match(/properties\/([^/?#]+)/)?.[1];
      const item = bySlug.get(slug);
      if (!item) return;
      card.dataset.gaDistrict = /ghaziabad/i.test(`${item.city} ${item.place}`) ? "ghaziabad" : slugify(item.city);
      card.dataset.gaLocation = slugify(item.place);
      card.dataset.gaLocationNormalized = slugify(item.place).replace(/-/g, "");
      card.dataset.gaType = listingCategory(item);
      card.dataset.gaPrice = String(item.price || 0);
      card.dataset.gaSearchText = `${item.name || ""} ${item.place || ""} ${item.city || ""} ${item.id || ""} ${item.type || ""}`.toLowerCase();
    });
  }

  function queryFilterState() {
    const params = new URLSearchParams(location.search);
    const locationId = params.get("locationId") || params.get("location") || slugify(params.get("city"));
    const legacyType = slugify(params.get("type"));
    const legacyTypes = {
      "residential-plot": "residential-plots",
      "houses-and-villas": "built-up-houses",
      "flats-and-apartments": "builder-flats",
      "agricultural-land": "agricultural-land-parcels",
    };
    const typeId = params.get("typeId") || (categoriesById.has(params.get("type")) ? params.get("type") : legacyTypes[legacyType] || "");
    const budget = params.get("budgetId") || params.get("budget") || "";
    filterState = {
      ...filterState,
      location: locationsById.has(locationId) ? locationId : "",
      type: categoriesById.has(typeId) ? typeId : "",
      budget,
    };
  }

  function matchesBudget(price, budget, min, max) {
    const ranges = {
      "budget-1": [0, 5000000],
      "budget-2": [5000000, 10000000],
      "budget-3": [10000000, 20000000],
      "budget-4": [20000000, 50000000],
      "budget-5": [50000000, Infinity],
    };
    const range = ranges[budget];
    if (range && !(price >= range[0] && price < range[1])) return false;
    if (min !== "" && price < Number(min)) return false;
    if (max !== "" && price > Number(max)) return false;
    return true;
  }

  function applyPropertyFilters() {
    const main = document.querySelector("main.inner");
    if (!main) return 0;
    const cards = [...main.querySelectorAll("article.card")];
    if (!cards.length) {
      const count = main.querySelector(".row b");
      if (count && count.textContent !== "0 properties") count.textContent = "0 properties";
      let empty = main.querySelector(".ga-empty-state");
      if (!empty) {
        empty = element("section", "ga-empty-state");
        empty.append(element("h2", "", "No matching properties are currently displayed."));
        empty.append(element("p", "", "Share your requirements with our team to enquire about current options."));
        empty.append(link("Enquire Now", toContactUrl({ location: filterState.location, type: filterState.type }), "btn"));
        main.querySelector(".grid")?.after(empty);
      }
      empty.hidden = false;
      return 0;
    }
    const params = new URLSearchParams(location.search);
    const savedOnly = params.get("saved") === "yes";
    let visible = 0;
    cards.forEach((card) => {
      const searchMatch = !filterState.search || card.dataset.gaSearchText?.includes(filterState.search.toLowerCase());
      const normalizedLocation = String(filterState.location || "").replace(/-/g, "");
      const cardLocation = String(card.dataset.gaLocationNormalized || "");
      const locationMatch = !filterState.location ||
        (filterState.location === "ghaziabad" ? card.dataset.gaDistrict === "ghaziabad" : (
          cardLocation === normalizedLocation ||
          cardLocation.includes(normalizedLocation)
        ));
      const typeMatch = !filterState.type || card.dataset.gaType === filterState.type;
      const price = Number(card.dataset.gaPrice || 0);
      const budgetMatch = matchesBudget(price, filterState.budget, filterState.min, filterState.max);
      const savedMatch = !savedOnly || card.querySelector(".save")?.getAttribute("aria-pressed") === "true";
      const show = searchMatch && locationMatch && typeMatch && budgetMatch && savedMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const count = main.querySelector(".row b");
    const countText = `${visible} ${visible === 1 ? "property" : "properties"}`;
    if (count && count.textContent !== countText) count.textContent = countText;
    const grid = cards[0].parentElement;
    let empty = main.querySelector(".ga-empty-state");
    if (!visible) {
      if (!empty) {
        empty = element("section", "ga-empty-state");
        empty.append(
          element("h2", "", "No matching properties are currently displayed."),
          element("p", "", "Share your requirements with our team to enquire about current options."),
        );
        const enquire = link("Enquire Now", toContactUrl({ location: filterState.location, type: filterState.type }), "btn");
        enquire.dataset.gaEnquire = "true";
        empty.append(enquire);
        grid.after(empty);
      }
      const enquire = empty.querySelector("[data-ga-enquire]");
      if (enquire) enquire.href = toContactUrl({ location: filterState.location, type: filterState.type });
      empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }
    updateFilterChips();
    return visible;
  }

  function updateFilterChips() {
    const chips = document.querySelector("main.inner .chips");
    if (!chips) return;
    const values = [];
    if (filterState.location) values.push(["location", locationsById.get(filterState.location)?.name]);
    if (filterState.type) values.push(["type", categoriesById.get(filterState.type)?.name]);
    if (filterState.budget) values.push(["budget", filterState.budget.replace("budget-", "Budget option ")]);
    const activeValues = values.filter(([, value]) => value);
    const existing = [...chips.querySelectorAll("button[data-ga-filter]")];
    if (existing.length === activeValues.length && existing.every((button, index) => button.dataset.gaFilter === activeValues[index][0] && button.dataset.gaLabel === activeValues[index][1])) return;
    chips.replaceChildren();
    activeValues.forEach(([key, value]) => {
      const chip = element("button", "chip", `${value} ×`);
      chip.type = "button";
      chip.dataset.gaFilter = key;
      chip.dataset.gaLabel = value;
      chip.addEventListener("click", () => {
        if (key === "location") filterState.location = "";
        else if (key === "type") filterState.type = "";
        else filterState.budget = "";
        updateFilterUrl();
        applyPropertyFilters();
      });
      chips.append(chip);
    });
  }

  function selectedBudgetId(select) {
    const selected = select?.selectedIndex || 0;
    return selected > 0 ? `budget-${selected}` : "";
  }

  function patchFilterDialog() {
    const dialog = [...document.querySelectorAll('dialog,[role="dialog"]')].find((item) => item.querySelector("h2,h3")?.textContent.trim() === "Filters");
    if (!dialog || dialog.dataset.gaFilters === "true") return;
    const header = [...dialog.children].find((child) => child.querySelector("h2,h3") && child.querySelector("button"));
    const closeButton = header?.querySelector("button");
    const panel = element("div", "ga-filter-panel");
    const locationLabel = element("label", "", "Location");
    const locationSelect = element("select");
    locationSelect.setAttribute("aria-label", "Location");
    setSelectOptions(locationSelect, [{ value: "", label: "All Locations" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))], filterState.location);
    locationLabel.append(locationSelect);
    const categoryLabel = element("div");
    categoryLabel.append(element("strong", "", "Property type"));
    const typeGroup = element("div", "ga-filter-types");
    const typeButtons = new Map();
    categories.forEach((category) => {
      const button = element("button", "", category.name);
      button.type = "button";
      button.setAttribute("aria-pressed", filterState.type === category.id ? "true" : "false");
      button.addEventListener("click", () => {
        filterState.type = filterState.type === category.id ? "" : category.id;
        typeButtons.forEach((item, id) => item.setAttribute("aria-pressed", filterState.type === id ? "true" : "false"));
        updateShowCount();
      });
      typeButtons.set(category.id, button);
      typeGroup.append(button);
    });
    categoryLabel.append(typeGroup);
    const budgetLabel = element("label", "", "Budget");
    const budgetSelect = element("select");
    budgetSelect.setAttribute("aria-label", "Budget");
    const budgetOptions = [
      { value: "", label: "Any budget" },
      { value: "budget-1", label: "Under ₹50 lakh" },
      { value: "budget-2", label: "₹50 lakh to < ₹1 Cr" },
      { value: "budget-3", label: "₹1 Cr to < ₹2 Cr" },
      { value: "budget-4", label: "₹2 Cr to < ₹5 Cr" },
      { value: "budget-5", label: "₹5 Cr and above" },
    ];
    setSelectOptions(budgetSelect, budgetOptions, filterState.budget);
    budgetLabel.append(budgetSelect);
    const ranges = element("div", "ga-filter-range");
    const minLabel = element("label", "", "Minimum price ₹");
    const minInput = element("input");
    minInput.type = "number";
    minInput.min = "0";
    minInput.inputMode = "numeric";
    minInput.value = filterState.min;
    minInput.setAttribute("aria-label", "Minimum price");
    minLabel.append(minInput);
    const maxLabel = element("label", "", "Maximum price ₹");
    const maxInput = element("input");
    maxInput.type = "number";
    maxInput.min = "0";
    maxInput.inputMode = "numeric";
    maxInput.value = filterState.max;
    maxInput.setAttribute("aria-label", "Maximum price");
    maxLabel.append(maxInput);
    ranges.append(minLabel, maxLabel);
    const actions = element("div", "actions");
    const reset = element("button", "", "Reset filters");
    reset.type = "button";
    const show = element("button", "btn", "Show properties");
    show.type = "button";
    actions.append(reset, show);
    panel.append(locationLabel, categoryLabel, budgetLabel, ranges, actions);
    dialog.replaceChildren(...(header ? [header, panel] : [panel]));
    if (closeButton) closeButton.addEventListener("click", () => setTimeout(applyPropertyFilters, 0), { once: true });
    const updateState = () => {
      filterState.location = locationSelect.value;
      filterState.budget = budgetSelect.value;
      filterState.min = minInput.value;
      filterState.max = maxInput.value;
      updateShowCount();
    };
    locationSelect.addEventListener("change", updateState);
    budgetSelect.addEventListener("change", updateState);
    minInput.addEventListener("input", updateState);
    maxInput.addEventListener("input", updateState);
    reset.addEventListener("click", () => {
      filterState = { location: "", type: "", budget: "", min: "", max: "", search: "" };
      setSelectOptions(locationSelect, [{ value: "", label: "All Locations" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))], "");
      budgetSelect.value = "";
      minInput.value = "";
      maxInput.value = "";
      const search = document.querySelector('main.inner input[aria-label="Search properties"]');
      if (search) search.value = "";
      typeButtons.forEach((button) => button.setAttribute("aria-pressed", "false"));
      updateShowCount();
    });
    show.addEventListener("click", () => {
      updateState();
      updateFilterUrl();
      applyPropertyFilters();
      closeButton?.click();
    });
    function updateShowCount() {
      const previous = filterState;
      updateStateValuesOnly();
      const count = applyPropertyFilters();
      show.textContent = `Show ${count} ${count === 1 ? "property" : "properties"}`;
      filterState = previous;
    }
    function updateStateValuesOnly() {
      filterState.location = locationSelect.value;
      filterState.budget = budgetSelect.value;
      filterState.min = minInput.value;
      filterState.max = maxInput.value;
    }
    updateShowCount();
    dialog.dataset.gaFilters = "true";
  }

  function updateFilterUrl() {
    const url = new URL(location.href);
    ["location", "type", "budget", "city", "locationId", "typeId", "budgetId"].forEach((key) => url.searchParams.delete(key));
    if (filterState.location) url.searchParams.set("locationId", filterState.location);
    if (filterState.type) url.searchParams.set("typeId", filterState.type);
    if (filterState.budget) url.searchParams.set("budgetId", filterState.budget);
    history.replaceState(null, "", url);
  }

  function setupPropertySearch() {
    if (readConfig().route !== "properties") return;
    dataForListings();
    queryFilterState();
    const search = document.querySelector('main.inner input[aria-label="Search properties"]');
    if (search && search.dataset.gaSearch !== "true") {
      filterState.search = search.value;
      const datalist = element("datalist");
      datalist.id = "ga-property-suggestions";
      const config = readConfig();
      const suggestions = new Set((config.list || []).flatMap((item) => [item.name, item.place, item.city, item.type]).filter(Boolean));
      suggestions.forEach((suggestion) => {
        const option = element("option");
        option.value = suggestion;
        datalist.append(option);
      });
      document.body.append(datalist);
      search.setAttribute("list", datalist.id);
      search.addEventListener("input", () => {
        filterState.search = search.value.trim();
        applyPropertyFilters();
      });
      search.dataset.gaSearch = "true";
    }
    document.querySelectorAll("main.inner .actions select[aria-label='Sort']").forEach((select) => {
      if (select.dataset.gaSort === "true") return;
      select.addEventListener("change", () => {
        const grid = document.querySelector("main.inner article.card")?.parentElement;
        const cards = [...(grid?.querySelectorAll(":scope > article.card") || [])];
        const direction = select.selectedIndex === 1 ? 1 : select.selectedIndex === 2 ? -1 : 0;
        if (direction) cards.sort((a, b) => direction * (Number(a.dataset.gaPrice) - Number(b.dataset.gaPrice))).forEach((card) => grid.append(card));
        applyPropertyFilters();
      });
      select.dataset.gaSort = "true";
    });
    patchFilterDialog();
    applyPropertyFilters();
  }

  function populateEnquiryPreferences(dialog) {
    if (dialog.dataset.gaPreferences === "true") return;
    const fields = [...dialog.querySelectorAll("input,textarea")];
    const inputLabel = (field) => [
      field.getAttribute("aria-label"),
      field.name,
      field.labels ? [...field.labels].map((label) => label.textContent).join(" ") : "",
      field.parentElement?.textContent,
    ].filter(Boolean).join(" ");
    const textFields = fields.filter((field) => field.tagName === "TEXTAREA" || (field.tagName === "INPUT" && !["checkbox", "radio", "submit"].includes(field.type)));
    const requirement = textFields.find((field) => /requirement/i.test(inputLabel(field))) || textFields[2];
    const message = textFields.find((field) => /message/i.test(inputLabel(field))) || textFields[3];
    if (!requirement || !message) return;
    const preferenceGroup = element("div", "ga-contact-preferences");
    const locationLabel = element("label", "", "Preferred location (optional)");
    const locationSelect = element("select");
    locationSelect.setAttribute("aria-label", "Preferred location");
    setSelectOptions(locationSelect, [{ value: "", label: "Choose a location" }, ...officialLocations.map(({ id, name }) => ({ value: id, label: name }))], "");
    locationLabel.append(locationSelect);
    const typeLabel = element("label", "", "Property type (optional)");
    const typeSelect = element("select");
    typeSelect.setAttribute("aria-label", "Property type");
    setSelectOptions(typeSelect, [{ value: "", label: "Choose a property type" }, ...categories.map(({ id, name }) => ({ value: id, label: name }))], "");
    typeLabel.append(typeSelect);
    preferenceGroup.append(locationLabel, typeLabel);
    (message.parentElement || requirement.parentElement).before(preferenceGroup);
    const params = new URLSearchParams(location.search);
    const locationId = params.get("location");
    const typeId = params.get("type");
    if (locationsById.has(locationId)) locationSelect.value = locationId;
    if (categoriesById.has(typeId)) typeSelect.value = typeId;
    const appendPreferences = () => {
      const notes = [
        locationSelect.value && `Preferred location: ${locationsById.get(locationSelect.value).name}`,
        typeSelect.value && `Property type: ${categoriesById.get(typeSelect.value).name}`,
      ].filter(Boolean);
      const original = message.value.split("\n").filter((line) => !line.startsWith("Preferred location:") && !line.startsWith("Property type:")).join("\n").trim();
      setNativeValue(message, [original, ...notes].filter(Boolean).join("\n"));
    };
    locationSelect.addEventListener("change", appendPreferences);
    typeSelect.addEventListener("change", appendPreferences);
    if (locationSelect.value || typeSelect.value) appendPreferences();
    dialog.dataset.gaPreferences = "true";
  }

  function setNativeValue(field, value) {
    const prototype = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    if (setter) setter.call(field, value);
    else field.value = value;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function patchEnquiryDialog() {
    document.querySelectorAll('dialog,[role="dialog"]').forEach((dialog) => {
      const heading = dialog.querySelector("h2,h3")?.textContent.trim();
      if (heading === "Enquiry") populateEnquiryPreferences(dialog);
    });
  }

  function autoOpenPrefilledEnquiry() {
    const params = new URLSearchParams(location.search);
    if (params.get("enquiry") !== "general" || readConfig().route !== "contact") return;
    if (document.querySelector('dialog,[role="dialog"]')) return;
    const button = [...document.querySelectorAll("main button")].find((item) => item.textContent.toLowerCase().includes("general enquiry"));
    button?.click();
  }

  function patchPrimaryLinks() {
    document.querySelectorAll("a").forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      const label = anchor.textContent.trim().toLowerCase();
      const oldRoute = href.match(/^(?:\.\.\/)?(residential-plots|commercial-land-and-plots|houses-and-villas|cottages|flats-and-apartments|agricultural-land)\/?$/);
      if (oldRoute) {
        const map = {
          "residential-plots": "residential-plots",
          "commercial-land-and-plots": "",
          "houses-and-villas": "built-up-houses",
          cottages: "",
          "flats-and-apartments": "builder-flats",
          "agricultural-land": "agricultural-land-parcels",
        };
        if (map[oldRoute[1]]) anchor.href = toPropertiesUrl({ type: map[oldRoute[1]] });
      }
      if (label === "compare the two areas") anchor.textContent = "Explore all locations";
    });
  }

  function updateHomeInsights() {
    if (readConfig().route !== "") return;
    const oldBuyerHeading = [...document.querySelectorAll("h2")].find((heading) => heading.textContent.trim().toLowerCase() === "buyer guides");
    const oldBuyerSection = oldBuyerHeading?.closest("section");
    oldBuyerSection?.remove();

    const exploreHeading = [...document.querySelectorAll("h2")].find((heading) => heading.textContent.trim() === "Explore sample properties");
    if (!exploreHeading) return;
    const categoryHeading = [...document.querySelectorAll("h2")].find((heading) => heading.textContent.trim() === "What are you looking for?");
    if (!categoryHeading) return;
    const categorySection = categoryHeading.closest("section");
    if (!categorySection || document.getElementById("property-insights")) return;

    const section = element("section", "wrap cj-property-insights");
    section.id = "property-insights";
    const head = element("div", "cj-property-insights__head");
    head.append(element("h2", "", "Property Insights"));
    head.append(link("View all articles", `${basePath()}guides/`));
    const grid = element("div", "grid cj-article-grid");
    section.append(head, grid);
    categorySection.before(section);
    if (typeof window.renderArticleCards === "function") window.renderArticleCards(grid, 4);

    const sellingLink = [...document.querySelectorAll(".search > a")].find((anchor) => anchor.textContent.toLowerCase().includes("selling"));
    if (sellingLink && !sellingLink.parentElement?.querySelector(".cj-read-guides-links")) {
      const links = element("div", "cj-read-guides-links");
      sellingLink.after(links);
      links.append(sellingLink);
      links.append(link("Read buyer guides", "#property-insights"));
    }
  }

  function updateHomeOwner() {
    if (readConfig().route !== "") return;
    const insights = document.getElementById("property-insights");
    if (!insights || document.getElementById("pk-roy-profile")) return;

    const section = element("section", "wrap ga-home-owner");
    section.id = "pk-roy-profile";
    section.setAttribute("aria-labelledby", "ga-home-owner-title");

    const portrait = element("figure", "ga-home-owner__portrait");
    portrait.append(imageNode(
      "WhatsApp Image 2026-12-28 at 1.59.10 PM.jpeg",
      "Mr. P.K. Roy, owner of Choudhary & Jha Associates",
      "",
      640,
      640,
    ));

    const copy = element("div", "ga-home-owner__copy");
    const title = element("h2", "", "Mr. P.K. Roy");
    title.id = "ga-home-owner-title";
    copy.append(
      element("p", "ga-home-owner__eyebrow", "Company leadership"),
      title,
      element("p", "", "Mr. P.K. Roy founded Choudhary & Jha Associates in 1994. He is the owner of the real estate consultancy based in Wave City, Ghaziabad, serving residential and commercial property requirements across Delhi NCR."),
    );

    section.append(portrait, copy);
    insights.after(section);
  }

  function updateHomeProjects() {
    if (readConfig().route !== "" || document.getElementById("projects")) return;
    const main = document.querySelector("main");
    if (!main) return;
    const sampleHeading = [...main.querySelectorAll("h2")].find((heading) => heading.textContent.trim() === "Explore sample properties");
    const sampleSection = sampleHeading?.closest("section");
    const section = element("section", "wrap ga-project-directory");
    section.id = "projects";
    section.setAttribute("aria-labelledby", "ga-project-directory-title");

    const intro = element("div", "ga-project-directory__intro");
    intro.append(element("p", "ga-project-directory__eyebrow", "Projects and locations"));
    const title = element("h2", "", "Explore projects by location");
    title.id = "ga-project-directory-title";
    intro.append(title, element("p", "", "Browse area searches and the project names shared with us. Project names are listed for reference; individual project details are not provided here."));
    section.append(intro);

    const storefront = element("aside", "ga-storefront-feature");
    const storefrontFigure = element("figure");
    storefrontFigure.append(
      imageNode("WhatsApp Image 2026-12-28 at 1.58.34 PM.jpeg", "Client-supplied storefront photo", "", 900, 600),
      element("figcaption", "ga-image-caption", "Storefront photo supplied by the client."),
    );
    const storefrontCopy = element("div");
    storefrontCopy.append(
      element("h3", "", "A Ghaziabad-based real estate firm"),
      element("p", "", "Choudhary & Jha Associates helps clients explore residential and commercial property options across Delhi NCR."),
      link("About our company", `${basePath()}about/`),
    );
    storefront.append(storefrontFigure, storefrontCopy);
    section.append(storefront);

    const locationsSection = element("section", "ga-project-locations");
    locationsSection.setAttribute("aria-labelledby", "ga-project-locations-title");
    const locationsHeading = element("h3", "", "Browse by location");
    locationsHeading.id = "ga-project-locations-title";
    const locationGrid = element("div", "ga-project-location-grid");
    projectAreas.forEach((area) => {
      const card = element("article", "ga-project-location-card");
      card.id = area.anchor || `project-area-${area.locationId}`;
      card.append(imageNode(`assets/${area.image}`, area.alt, "", 640, 420));
      card.append(element("h4", "", area.name));
      card.append(element("p", "", area.description));
      card.append(link(area.locationId ? "Explore properties" : "Ask about Sun City", area.locationId ? projectAreaUrl(area) : toContactUrl()));
      locationGrid.append(card);
    });
    locationsSection.append(
      locationsHeading,
      locationGrid,
      element("p", "ga-project-image-note", "Location-card images are illustrative and may not depict the named area."),
    );
    section.append(locationsSection);

    const projectGroups = [
      { title: "Commercial", image: "10.webp", alt: "Illustrative NCR commercial buildings, not a listed project photograph", names: ["Wave Galleria", "SKA Arcadia", "Astrus Capella", "Karyan Citywalk", "Karyan Streetwalk", "Avenue IV", "Street 45"] },
      { title: "Residential", image: "4.webp", alt: "Illustrative apartment community, not a listed project photograph", names: ["Veridia Heights", "Eden", "Veridia", "Eligo", "Wave Executive Floors", "Swamanorath", "Dream Homes", "Wave Floors", "Gaur NYC", "Jade County", "SKA Divine", "SKA Imperia"] },
    ];
    const groupGrid = element("div", "ga-project-groups");
    projectGroups.forEach(({ title: groupTitle, image, alt, names }) => {
      const group = element("section", "ga-project-group");
      const heading = element("div", "ga-project-group__heading");
      heading.append(imageNode(`assets/${image}`, alt, "", 400, 280), element("h3", "", groupTitle));
      const list = element("ul", "ga-project-name-list");
      names.forEach((name) => list.append(element("li", "", name)));
      group.append(heading, list);
      groupGrid.append(group);
    });
    section.append(groupGrid);

    const enquiries = element("div", "ga-project-enquiries");
    const nri = element("section", "ga-project-enquiry");
    nri.id = "nri-enquiry";
    const nriCopy = element("div", "ga-project-enquiry__copy");
    nriCopy.append(
      element("h3", "", "NRI enquiries"),
      element("p", "", "NRI information is not currently available on this site. Send a general enquiry and mention NRI."),
      link("Send an NRI enquiry", toContactUrl()),
    );
    nri.append(imageNode("assets/4.webp", "Illustrative residential property, not an NRI service advertisement", "", 400, 300), nriCopy);
    const career = element("section", "ga-project-enquiry");
    career.id = "career-enquiry";
    const careerCopy = element("div", "ga-project-enquiry__copy");
    careerCopy.append(
      element("h3", "", "Career enquiries"),
      element("p", "", "No job openings are listed here. Send a general enquiry and mention Career."),
      link("Send a career enquiry", toContactUrl()),
    );
    career.append(imageNode("assets/10.webp", "Illustrative commercial property, not a depiction of an open role", "", 400, 300), careerCopy);
    enquiries.append(nri, career);
    section.append(enquiries);

    if (sampleSection) sampleSection.before(section);
    else main.append(section);
  }

  function updateGuidesIndex() {
      if (readConfig().route !== "guides") return;
      const h1 = document.querySelector("main.inner > h1");
      if (h1) h1.textContent = "Property Insights";
      document.querySelectorAll("main.inner h2").forEach((heading) => {
        if (heading.textContent.trim().toLowerCase() === "buyer guides") heading.remove();
      });
      document.title = "Property Insights | Choudhary & Jha Associates";
      updateMeta('meta[name="description"]', "content", "Property guides for homes, plots, industrial property and selling in Ghaziabad and NCR.");
      updateMeta('meta[property="og:title"]', "content", "Property Insights | Choudhary & Jha Associates");
      updateMeta('meta[property="og:description"]', "content", "Read practical buyer and seller guides for Ghaziabad and NCR.");

      const grid = document.querySelector("main.inner section.wrap .grid");
      if (!grid || grid.dataset.cjGuides === "true") return;
      if (typeof window.renderArticleCards === "function") window.renderArticleCards(grid, 4);
      const legacy = [
        ["guides/plot-visit/", "assets/9.webp", "What to Check on a Residential Plot Visit in Wave City, Ghaziabad"],
        ["guides/flat-or-house/", "assets/11.webp", "Flat or Independent House in Ghaziabad?"],
        ["guides/area-units/", "assets/14.webp", "Area Units for a Ghaziabad Plot"],
      ];
      legacy.forEach(([href, image, title]) => {
        const card = element("article", "article-card");
        const linkNode = link("", href, "article-card__link");
        linkNode.setAttribute("aria-label", title);
        const media = element("span", "article-card__media");
        const img = element("img");
        img.src = `/${image}`;
        img.alt = title;
        img.width = 1200;
        img.height = 675;
        img.loading = "lazy";
        media.append(img);
        const meta = element("span", "article-card__meta");
        meta.append(element("span", "", "Buyer guide"), element("span", "", "Read guide"));
        linkNode.append(media, meta, element("span", "article-card__title", title), element("span", "article-card__summary", "Practical checks and a clear next step."), element("span", "article-card__action", "Read article →"));
        card.append(linkNode);
        grid.append(card);
      });
      grid.classList.add("cj-article-grid");
      grid.dataset.cjGuides = "true";
  }

  function patchBlogLabels() {
    document.querySelectorAll("nav a, nav button, footer a, dialog a, dialog button").forEach((item) => {
      if (item.textContent.trim() === "Guides" || item.textContent.trim() === "Buyer guides") {
        item.textContent = "Blog & Guides";
        if (item.classList.contains("line")) item.href = `${basePath()}guides/`;
      }
      if (item.tagName === "BUTTON" && item.textContent.trim() === "Resources") {
        const textNode = [...item.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
        if (textNode) textNode.nodeValue = "Blog & Guides";
      }
    });
  }

  function boot() {
    addStyle();
    pageMetadata();
    updateBranding();
    updatePrimaryNavigation();
    updateHeroAndSearch();
    updateCategorySection();
    updateHomeInsights();
    updateHomeOwner();
    updateHomeProjects();
    updateGuidesIndex();
    updateAboutSection();
    updateStats();
    updateLocationExplorer();
    updateAreasPage();
    updateAboutCategories();
    updateServices();
    updateFaqs();
    footerLinks();
    patchBlogLabels();
    patchMenus();
    patchFilterDialog();
    setupPropertySearch();
    patchEnquiryDialog();
    autoOpenPrefilledEnquiry();
    patchPrimaryLinks();
  }

  let started = false;
  const startAfterHydration = () => {
    if (started) return;
    started = true;
    document.addEventListener("click", () => {
      setTimeout(() => {
        patchMenus();
        patchFilterDialog();
        patchEnquiryDialog();
      }, 50);
    }, true);
    boot();
  };
  const isHydrated = () => {
    if (document.readyState !== "complete") return false;
    const root = document.querySelector("#root");
    const containerKey = root && Object.getOwnPropertyNames(root).find((key) => key.startsWith("__reactContainer$"));
    const rootFiber = containerKey && root[containerKey]?.stateNode;
    const current = rootFiber?.current;
    if (!current || current.memoizedState?.isDehydrated !== false || rootFiber.pendingLanes !== 0) return false;
    let hydrating = false;
    const visit = (fiber) => {
      if (!fiber || hydrating) return;
      if (fiber.flags & 4096) {
        hydrating = true;
        return;
      }
      visit(fiber.child);
      visit(fiber.sibling);
    };
    visit(current);
    return !hydrating;
  };
  const waitForHydration = () => {
    let stableChecks = 0;
    const check = () => {
      if (started) return;
      stableChecks = isHydrated() ? stableChecks + 1 : 0;
      if (stableChecks >= 3) {
        startAfterHydration();
        return;
      }
      setTimeout(check, 75);
    };
    check();
  };
  if (document.readyState === "complete") waitForHydration();
  else window.addEventListener("load", waitForHydration, { once: true });
})();

