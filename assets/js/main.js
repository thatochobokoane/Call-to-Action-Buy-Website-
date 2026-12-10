/* ==========================================================================
   FIRST TAKE — Interactive Industry Directory, FAQ Accordion & Analytics Hooks
   ========================================================================== */

const INDUSTRIES_DATA = [
  {
    id: "educational",
    number: "01",
    label: "Educational Institutions",
    quoteValue: "Educational institution",
    heading: "Give your institution a place to inform, connect and grow.",
    intro: "Schools, colleges, training centres and other educational institutions need a reliable place to communicate with students, parents, staff and the wider community.",
    coreFeaturesTitle: "What a website can provide",
    coreFeatures: [
      "Institutional history and background",
      "Academic programmes and courses",
      "Admission requirements and application information",
      "Term dates and academic calendars",
      "Tuition and fee information",
      "Staff and management profiles",
      "School policies and examination announcements",
      "News, events and online application or enquiry forms"
    ],
    advancedTitle: "Additional functionality for larger institutions",
    advancedFeatures: [
      "Student application portals",
      "Parent information portals",
      "Document downloads (prospectuses, forms, policies)",
      "Online payment integrations",
      "Learning management integrations",
      "Secure login areas"
    ],
    note: null,
    cta: "Let's build your institution's website."
  },
  {
    id: "churches",
    number: "02",
    label: "Churches & Religious Organisations",
    quoteValue: "Church or religious organisation",
    heading: "Make it easier for your community to stay connected.",
    intro: "A church website should help existing members stay informed while making it easier for new visitors to learn about the church.",
    coreFeaturesTitle: "What your website can include",
    coreFeatures: [
      "Church history and leadership",
      "Service times and location",
      "Ministries and departments",
      "Weekly announcements and upcoming events",
      "Sermon recordings and livestream links",
      "Prayer request forms",
      "Giving and donation information",
      "Community outreach programmes and contact details"
    ],
    advancedTitle: "Additional functionality",
    advancedFeatures: [
      "Event registration",
      "Online donations through suitable payment providers",
      "Sermon and media libraries",
      "Ministry registration forms",
      "Volunteer applications"
    ],
    note: null,
    cta: "Give your church a home online."
  },
  {
    id: "real-estate",
    number: "03",
    label: "Real Estate & Property Agencies",
    quoteValue: "Real estate",
    heading: "Help people find a place to call home.",
    intro: "Whether you rent, sell or manage properties, a website can make it easier for potential clients to explore available properties and contact the agent directly.",
    coreFeaturesTitle: "What a property website may include",
    coreFeatures: [
      "Properties for sale and properties for rent",
      "Property photographs and neighbourhood information",
      "Asking prices or rental rates",
      "Property descriptions, bedrooms, bathrooms and size",
      "Available amenities and viewing arrangements",
      "Agent profiles and property enquiry forms"
    ],
    advancedTitle: "Advanced property features",
    advancedFeatures: [
      "Search by location and price range",
      "Property type filters",
      "Rental and purchase categories",
      "Interactive maps",
      "Viewing appointment requests",
      "Property submission forms"
    ],
    note: null,
    cta: "Let's put your properties online."
  },
  {
    id: "cleaning-staffing",
    number: "04",
    label: "Cleaning & Domestic Staffing",
    quoteValue: "Cleaning services",
    heading: "Help households find the right support.",
    intro: "Cleaning businesses and domestic staffing agencies often need to communicate detailed service information and understand the specific requirements of each client without relying on lengthy conversations.",
    coreFeaturesTitle: "Cleaning service options",
    coreFeatures: [
      "Residential and commercial cleaning",
      "Deep cleaning and once-off cleaning",
      "Regular household and office cleaning",
      "Move-in, move-out and post-construction cleaning",
      "Service locations and quotation requests"
    ],
    advancedTitle: "Structured domestic staffing & nanny intake",
    advancedFeatures: [
      "Household profile (location, occupants, property size, children & dependants)",
      "Staffing arrangement (live-in or live-out, languages, qualifications, references)",
      "Defined responsibilities (cleaning, laundry, cooking, childcare, school runs)",
      "Working hours, accommodation, remuneration expectations and start date"
    ],
    note: "Privacy safeguard: Public pages never display private candidate profiles or sensitive household information. Enquiries are routed privately to the agency for review.",
    cta: "Tell us what kind of household support you need."
  },
  {
    id: "salons",
    number: "05",
    label: "Hairdressers, Nail Techs & Salons",
    quoteValue: "Salon and beauty",
    heading: "Let customers see your work and book their next appointment.",
    intro: "A salon website should help customers understand the services available, see your completed work and make appointments easily.",
    coreFeaturesTitle: "What your salon website can include",
    coreFeatures: [
      "Hair services, braiding, styling and treatments",
      "Nail services, manicures, pedicures and beauty treatments",
      "Service prices and opening hours",
      "Before-and-after photographs and gallery of completed work",
      "Staff profiles, salon location and appointment booking"
    ],
    advancedTitle: "Additional booking functionality",
    advancedFeatures: [
      "Appointment calendars and available time slots",
      "Booking confirmations and cancellation policies",
      "Direct WhatsApp booking",
      "Deposit or payment integrations",
      "Service-specific booking forms"
    ],
    note: null,
    cta: "Give your clients an easier way to book."
  },
  {
    id: "catering",
    number: "06",
    label: "Chefs & Catering Businesses",
    quoteValue: "Chef and catering",
    heading: "Put your menu, experience and services on display.",
    intro: "A website can help chefs and catering companies attract clients for private functions, weddings, corporate events and private dining.",
    coreFeaturesTitle: "What your website can showcase",
    coreFeatures: [
      "Catering packages and menu options",
      "High-quality food photography",
      "Private chef, wedding, corporate and event catering",
      "Pricing guidance and dietary options",
      "Previous events, client testimonials and service locations"
    ],
    advancedTitle: "Structured event enquiry form collects",
    advancedFeatures: [
      "Type of event, event date and venue location",
      "Number of guests and preferred menu style",
      "Dietary requirements and allergies",
      "Service style, budget indication and special requests"
    ],
    note: null,
    cta: "Let's put your culinary work on the table."
  },
  {
    id: "creators-mcs",
    number: "07",
    label: "Influencers, Creators & MCs",
    quoteValue: "Influencer or content creator",
    heading: "Your work should be easy to discover.",
    intro: "A portfolio website gives creative professionals a dedicated space to present their experience, work and availability—especially when work is spread across social media platforms.",
    coreFeaturesTitle: "Portfolio & media essentials",
    coreFeatures: [
      "Professional biography, photographs and video portfolio",
      "Previous events, brand collaborations and media coverage",
      "Client testimonials, social media links and rate guidance"
    ],
    advancedTitle: "Tailored by role (MCs, Influencers & Creators)",
    advancedFeatures: [
      "MCs: Corporate functions, weddings, concerts, awards, conferences & private events",
      "Influencers: Content categories, audience insights, brand partnerships & campaign examples",
      "Content Creators: Video production, photography, creative projects & portfolio links"
    ],
    note: null,
    cta: "Give your work a professional home."
  },
  {
    id: "transport",
    number: "08",
    label: "Taxi & Transport Companies",
    quoteValue: "Taxi and transport",
    heading: "Make booking a ride easier.",
    intro: "A transport website should make it straightforward for customers to explore your services and submit ride requests.",
    coreFeaturesTitle: "Transport information & services",
    coreFeatures: [
      "Available transport services and service areas",
      "Vehicle information and fleet overview",
      "Airport transfers, local trips and long-distance travel",
      "Corporate transport, group transport and booking instructions"
    ],
    advancedTitle: "Structured ride request form collects",
    advancedFeatures: [
      "Passenger name and contact number",
      "Pick-up location and destination",
      "Travel date, departure time, passengers and luggage requirements",
      "Pre-filled WhatsApp message or prepared email submission"
    ],
    note: "Booking clarity: Your website clearly explains to passengers that submitting a ride request does not automatically confirm a booking until your dispatch team confirms availability.",
    cta: "Make your next trip easier to arrange."
  },
  {
    id: "consultants",
    number: "09",
    label: "Business Consultants & Advisors",
    quoteValue: "Business consulting",
    heading: "Let people understand your expertise before they contact you.",
    intro: "Consultants and professional service providers sell knowledge, experience and specialised services. A website explains your work and attracts clients who need your expertise.",
    coreFeaturesTitle: "What your consultancy website can include",
    coreFeatures: [
      "Professional biography and areas of specialisation",
      "Services offered and industry experience",
      "Previous projects, case studies and professional qualifications",
      "Client testimonials, articles and insights",
      "Consultation booking and enquiry forms"
    ],
    advancedTitle: "Ideal for",
    advancedFeatures: [
      "Business, financial and management consultants",
      "Marketing and human resource consultants",
      "Legal and compliance professionals",
      "Training providers and strategic advisers"
    ],
    note: null,
    cta: "Give your expertise a professional presence."
  },
  {
    id: "construction",
    number: "10",
    label: "Construction & Contractors",
    quoteValue: "Construction",
    heading: "Show people what you can build.",
    intro: "A construction website demonstrates experience, completed projects and the specialised trade services your company delivers.",
    coreFeaturesTitle: "Services & proof of work",
    coreFeatures: [
      "Building, construction and renovations",
      "Electrical, plumbing, painting, roofing and interior finishing",
      "Project management and completed project galleries",
      "Before-and-after photographs, equipment, credentials and service locations"
    ],
    advancedTitle: "Structured project quotation form collects",
    advancedFeatures: [
      "Type of project, location and property type",
      "Approximate project size and scope of work",
      "Desired start date and contact details",
      "Option to reference or attach available plans, drawings or site photos"
    ],
    note: null,
    cta: "Let's put your work on display."
  },
  {
    id: "other",
    number: "11",
    label: "Other Businesses & Freelancers",
    quoteValue: "Other",
    heading: "If you offer a service, there is probably a place for you online.",
    intro: "Your business does not need to fit neatly into one of the categories above. If you serve customers, your website should help them understand what you do, what you offer and how to engage you.",
    coreFeaturesTitle: "Examples of businesses we also build for",
    coreFeatures: [
      "Photographers and event planners",
      "Fitness instructors and personal trainers",
      "Fashion designers and retail businesses",
      "Manufacturers and repair services",
      "Mechanics, coaches, freelancers and training providers"
    ],
    advancedTitle: "Built around your exact workflow",
    advancedFeatures: [
      "Clear service explanations without technical jargon",
      "Direct WhatsApp and email enquiry routing",
      "Custom intake questions tailored to how you quote or book clients",
      "Mobile-first presentation designed for customers on the move"
    ],
    note: null,
    cta: "Tell us about your business."
  }
];

const FAQ_DATA = [
  {
    q: "Do I need to understand website development?",
    a: "No. You only need to explain what you want your website to achieve. We'll help you work out the appropriate solution."
  },
  {
    q: "How much does a website cost?",
    a: "It depends on the design, number of pages and functionality required. We prepare quotations based on individual project requirements."
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. Existing websites can be reviewed and redesigned according to your requirements."
  },
  {
    q: "Can my website connect to WhatsApp?",
    a: "Yes. Your website can include WhatsApp contact links, pre-filled enquiry messages and booking requests."
  },
  {
    q: "Can customers book appointments through my website?",
    a: "Yes. Appointment functionality can be included, depending on the booking requirements."
  },
  {
    q: "Can I update my own website?",
    a: "This depends on the type of website developed. Content management functionality can be discussed during the quotation process."
  },
  {
    q: "Do you provide domain names and hosting?",
    a: "Domain registration and hosting arrangements can be discussed and included in the project quotation where required."
  },
  {
    q: "Can I have a website even if I have a small business?",
    a: "Absolutely. Websites can be designed according to the size, requirements and resources of the business."
  },
  {
    q: "How long does development take?",
    a: "The timeline depends on the scope, content readiness and functionality required. This will be discussed before work begins."
  },
  {
    q: "What if I don't know what kind of website I need?",
    a: "That's fine. Tell us about your business and what you want customers to be able to do. We'll help identify what would work."
  }
];

// Lightweight privacy-respecting event tracker (stores non-PII interaction counts locally & dispatches custom events)
window.firstTakeTrack = function (eventName, detail = {}) {
  try {
    const key = "ft_analytics_summary";
    const current = JSON.parse(localStorage.getItem(key) || "{}");
    current[eventName] = (current[eventName] || 0) + 1;
    localStorage.setItem(key, JSON.stringify(current));
    window.dispatchEvent(new CustomEvent("firsttake:track", { detail: { eventName, ...detail } }));
  } catch (e) {
    // Fail silently if storage is restricted
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.firstTakeTrack("homepage_visit", {
    device: window.innerWidth < 768 ? "mobile" : "desktop"
  });

  // Render Interactive Industry Directory
  const tabsContainer = document.getElementById("industryTabs");
  const panelContainer = document.getElementById("industryPanel");

  function renderIndustryPanel(industry) {
    if (!panelContainer) return;

    const noteHtml = industry.note
      ? `<div class="industry-note">${industry.note}</div>`
      : "";

    panelContainer.innerHTML = `
      <div class="industry-panel-header">
        <span class="industry-category-tag">Category ${industry.number} — ${industry.label}</span>
        <h3 class="subsection-title industry-animated-heading is-entering" id="activeIndustryHeading">${industry.heading}</h3>
        <p>${industry.intro}</p>
      </div>
      <div class="industry-columns">
        <div class="industry-list-block">
          <h4>${industry.coreFeaturesTitle}</h4>
          <ul class="editorial-list">
            ${industry.coreFeatures.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="industry-list-block">
          <h4>${industry.advancedTitle}</h4>
          <ul class="editorial-list">
            ${industry.advancedFeatures.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
      ${noteHtml}
      <div class="industry-actions">
        <a href="#request-quote" class="btn btn-primary" data-prefill-industry="${industry.quoteValue}">
          ${industry.cta}
        </a>
        <a href="https://wa.me/26662726849?text=${encodeURIComponent(`Hello First Take, I'd like to enquire about a website for: ${industry.label}.`)}"
           target="_blank" rel="noopener noreferrer" class="btn btn-secondary-light track-whatsapp">
          Discuss on WhatsApp
        </a>
      </div>
    `;

    // Trigger restrained heading animation
    const headingEl = document.getElementById("activeIndustryHeading");
    if (headingEl) {
      requestAnimationFrame(() => {
        headingEl.classList.remove("is-entering");
        headingEl.classList.add("is-visible");
      });
    }

    // Bind CTA prefill to Request a Quote form
    const prefillBtn = panelContainer.querySelector("[data-prefill-industry]");
    if (prefillBtn) {
      prefillBtn.addEventListener("click", () => {
        const targetVal = prefillBtn.getAttribute("data-prefill-industry");
        const checkbox = document.querySelector(`input[name="businessCategory"][value="${targetVal}"]`);
        if (checkbox && !checkbox.checked) {
          checkbox.checked = true;
          checkbox.dispatchEvent(new Event("change", { bubbles: true }));
        }
        window.firstTakeTrack("quote_button_click", { source: `industry_${industry.id}` });
      });
    }
  }

  if (tabsContainer && panelContainer) {
    INDUSTRIES_DATA.forEach((ind, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `industry-tab-btn${idx === 0 ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      btn.innerHTML = `<span>${ind.label}</span><span class="industry-tab-index">${ind.number}</span>`;

      btn.addEventListener("click", () => {
        tabsContainer.querySelectorAll(".industry-tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderIndustryPanel(ind);
        window.firstTakeTrack("industry_view", { industry: ind.id });
      });

      tabsContainer.appendChild(btn);
    });

    renderIndustryPanel(INDUSTRIES_DATA[0]);
  }

  // Render FAQ Accordion
  const faqContainer = document.getElementById("faqList");
  if (faqContainer) {
    FAQ_DATA.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = `faq-item${index === 0 ? " open" : ""}`;
      wrapper.innerHTML = `
        <button type="button" class="faq-question" aria-expanded="${index === 0 ? "true" : "false"}">
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">${index === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-answer">
          <p>${item.a}</p>
        </div>
      `;

      const qBtn = wrapper.querySelector(".faq-question");
      const icon = wrapper.querySelector(".faq-icon");
      qBtn.addEventListener("click", () => {
        const isOpen = wrapper.classList.toggle("open");
        qBtn.setAttribute("aria-expanded", String(isOpen));
        icon.textContent = isOpen ? "−" : "+";
      });

      faqContainer.appendChild(wrapper);
    });
  }

  // Scroll reveal for headings and sections
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            if (entry.target.id === "who-we-build-for") {
              window.firstTakeTrack("industry_section_view");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal-on-scroll, section[id]").forEach((el) => observer.observe(el));
  }

  // Track WhatsApp, Email, and Quote CTA clicks
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href.includes("wa.me")) {
      window.firstTakeTrack("whatsapp_click");
    } else if (href.startsWith("mailto:")) {
      window.firstTakeTrack("email_click");
    } else if (href === "#request-quote") {
      window.firstTakeTrack("quote_button_click");
    }
  });
});
