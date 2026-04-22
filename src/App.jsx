import { useEffect, useMemo, useState } from "react";

const startupData = {
  rk: {
    company: "R K Innovations (Lorio)",
    founder: "Sumit Agrawal",
    sector: "Logistics SaaS",
    ask: "₹3.46 Cr",
    revenue: "₹0 last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/R K innovations Pvt Ltd_pitch_deck_RK innovations Pitch Deck.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/R K innovations Pvt Ltd_fund_utilization_plan_Lorio_Fund_Utilisation Plan.pdf",
    website: "https://www.lorio.in",
    summary: "One-stop SaaS platform for small and medium fleet owners to manage trips, drivers, documents, and maintenance.",
    highlights: ["Per-truck SaaS model", "25+ years founder logistics experience", "IIM Visakhapatnam incubated"],
  },
  dopar: {
    company: "Dopar Energy",
    founder: "Ganesh Shelke",
    sector: "EV / Clean Mobility",
    ask: "₹1.5 Cr",
    revenue: "₹2.21L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Dopar Energy Private Limited_pitch_deck_Dopar Energy_Pitchdeck_Pre-Seed_.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Dopar Energy Private Limited_fund_utilization_plan_Dopar Energy_Pitchdeck_Pre-Seed_.pdf",
    website: "https://doparenergy.com/",
    summary: "Software-defined EV motor controllers for light electric vehicles, focused on local supply, efficiency, and repairability.",
    highlights: ["25,000+ km field-tested", "Patented control stack", "FITT IIT Delhi incubated"],
  },
  torchit: {
    company: "Torchit",
    founder: "Hunny Bhagchandani",
    sector: "Assistive Tech / Social Impact",
    ask: "₹5 Cr",
    revenue: "₹12 Cr last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Torchit Private Limited_pitch_deck_HD TorchitB Startup ETF2.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Torchit Private Limited_fund_utilization_plan_I HD Torchit Startup AII.pdf",
    website: "https://mytorchit.com",
    summary: "Affordable assistive technologies such as Saarthi Smart Cane, Jyoti AI Smart Glass, EnableMart, and resource centers.",
    highlights: ["1.2M+ lives impacted in deck", "40+ countries", "6+ IP assets and major partners"],
  },
  svan: {
    company: "Svan Autotech / Garaaz",
    founder: "Shaleen Agarwal",
    sector: "Automobile Services",
    ask: "₹5 Cr",
    revenue: "₹12 Cr last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Svan Autotech Private LImited_pitch_deck_Garaaz Deck Sep 2025.pdf",
    fundPlan: "",
    website: "",
    summary: "Automotive aftermarket and garage ecosystem business led by an operator with deep auto-domain experience.",
    highlights: ["Auto sector domain fit", "Revenue scale present", "Founder has 15+ years domain experience"],
  },
  fusion: {
    company: "Fusion Cards / CardGenie",
    founder: "Bhaskar T",
    sector: "Fintech / Payments",
    ask: "₹17 Cr",
    revenue: "₹0 last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Fusion Cards (CardGenie Financial Services Private Limited)_pitch_deck_Fusion Cards_Pitch Deck_compressed.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Fusion Cards (CardGenie Financial Services Private Limited)_fund_utilization_plan_Fusion Cards_Strategic Rollout and Investment Linked Project Estimate.pdf",
    website: "https://www.fusioncards.in",
    summary: "Payment orchestration layer that consolidates cards and optimizes payment choice by rewards, offers, and intent.",
    highlights: ["IIM Ahmedabad founder", "Programmable payment intelligence", "Fintech TAM but large ask"],
  },
  techphosis: {
    company: "TechPhosis",
    founder: "Ritesh Aggarwal",
    sector: "Private 5G / Deeptech",
    ask: "₹16 Cr",
    revenue: "₹1.44 Cr last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/TechPhosis Private Limited_pitch_deck_TechPhosis PITCH_Sep25_iHUB.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/TechPhosis Private Limited_fund_utilization_plan_TechPhosis Planned Use of Funds.pdf",
    website: "https://www.techphosis.com",
    summary: "Private 5G networks, innovation labs for 5G/6G and AI, and public-safety connectivity solutions.",
    highlights: ["B2B deeptech", "5G IPR strategy", "Capgemini APAC background"],
  },
  igo: {
    company: "iGo",
    founder: "Sravan Kumar Appana",
    sector: "Electric Mobility",
    ask: "₹8 Cr",
    revenue: "₹8L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/iGo_pitch_deck_iGo highspeed electric trike (10)_compressed.pdf",
    fundPlan: "",
    website: "",
    summary: "High-speed electric trike / mobility business in the automobile and EV category.",
    highlights: ["EV category", "Mobility hardware", "Ticket above most early-stage ranges"],
  },
  omtv: {
    company: "Sri Bahubali Media / OM TV",
    founder: "Nitin Jai Shukla",
    sector: "Media / Communication",
    ask: "₹5 Cr",
    revenue: "₹56L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/sri bahubali media pvt ltd_pitch_deck_OMTV Pitch Deck v3.pdf",
    fundPlan: "",
    website: "",
    summary: "Indic storytelling app and media platform focused on Sanatan Dharma, spiritual, and Indian cultural content.",
    highlights: ["Consumer media/IP", "Revenue present", "Niche cultural content"],
  },
  humlog: {
    company: "Humlogjobs / Parallel Platform",
    founder: "Vivek Kumar Shahi",
    sector: "HRTech / Blue-collar Jobs",
    ask: "₹3.5 Cr",
    revenue: "₹60L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Parallel Platform Private Limited brand Humlogjobs_pitch_deck_Parallel Platform Humlogjobs iHub Gujarat_compressed.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Parallel Platform Private Limited brand Humlogjobs_fund_utilization_plan_Investment Ask & Utlilization Plan.pdf",
    website: "https://www.humlogjobs.com/homepage",
    summary: "AI-enabled social community platform for lower-income and blue-collar job seekers with upskilling and placement support.",
    highlights: ["₹60L FY revenue", "IIT Delhi and IIM Lucknow EIC", "B2C + B2B + B2G model"],
  },
  vision: {
    company: "Visotonics / Visionexcl Technologies",
    founder: "Pranav Asthana",
    sector: "AI / Logistics Computer Vision",
    ask: "₹2 Cr",
    revenue: "₹6L last FY",
    status: "Confirmed",
    womenFirst: true,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Visionexcl Technologies_pitch_deck_Visotonics.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Visionexcl Technologies_fund_utilization_plan_Expense_Allocation_Table.pdf",
    website: "https://excl.ai",
    summary: "Camera-agnostic AI inspection and tracking platform for container logistics and yard automation.",
    highlights: ["1.2L inspections/month in workbook", "1 patent", "Female co-founder/product head"],
  },
  itx: {
    company: "ITX Care / DrAtHome",
    founder: "Shalendra B Sinha",
    sector: "Healthcare / Telemedicine",
    ask: "₹1.5 Cr",
    revenue: "₹8L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/ITX CARE PRIVATE LIMITED_pitch_deck_Presentation I Hub Gujarat.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/ITX CARE PRIVATE LIMITED_fund_utilization_plan_Fund Utilisation.pdf",
    website: "https://doctorathome.co.in/",
    summary: "Live healthcare consultation solution replicating physical consultation using CNRGI machine and application.",
    highlights: ["Patent publication", "Healthcare fit", "B2B2C franchise model"],
  },
  star: {
    company: "STAR / Avkashyaan",
    founder: "Sunny Kabrawala",
    sector: "Aerospace & Defence",
    ask: "Deck path in workbook",
    revenue: "N/A",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "rise-applications/pitch-decks/B6ShcUIdaD3F6OXM6DxcdA2g1jiWtbmFS1zFSSPa.pdf",
    fundPlan: "rise-applications/fund-utilization-plans/K6rNxoHCELgL4V5Z95zhKeJ38R35ggEVf2usypm8.pdf",
    website: "https://www.linkedin.com/company/starlabsurat1/",
    summary: "KALAM suborbital launch platform for microgravity research and hypersonic testing.",
    highlights: ["Aerospace and defence", "High-cadence launch thesis", "Working public deck link needed"],
  },
  sharvion: {
    company: "Sharvion Global Industries",
    founder: "Lt Col Sunil Kumar VM",
    sector: "Climate Tech / CBG",
    ask: "₹1.5 Cr noted; deck path in workbook",
    revenue: "Pre-revenue",
    status: "Confirmed",
    womenFirst: true,
    pitchDeck: "rise-applications/pitch-decks/4vjDodTeXZL1gQibIBVxixgk0zsfylYfpJtRhbi3.pdf",
    fundPlan: "rise-applications/fund-utilization-plans/vAGfCUNAQGH3bbeHEHHugQUIT5LHX9iJZBtX3N0G.pdf",
    website: "",
    summary: "Automated medium-scale compressed biogas system processing biomass into SATAT-compliant CBG and organic manure.",
    highlights: ["Female CTO", "Climate / clean energy", "Dual revenue: CBG + manure"],
  },
  blue: {
    company: "Blue Encore",
    founder: "Shelly Sinha",
    sector: "Games & Entertainment",
    ask: "₹3 Cr",
    revenue: "₹6.8 Cr total noted",
    status: "Confirmed",
    womenFirst: true,
    pitchDeck: "PitchDeck (internal upload listed in workbook)",
    fundPlan: "",
    website: "https://bluencore.com/",
    summary: "Board game IP studio building India-origin global tabletop IP with physical, digital, and transmedia potential.",
    highlights: ["Female founder", "Consumer/IP angle", "NID incubated"],
  },
  egpt: {
    company: "E-GPT / ElectroGlobal",
    founder: "Saurabh Sharma",
    sector: "Robotics / IoT Prototyping",
    ask: "₹25L",
    revenue: "₹0 last FY",
    status: "Confirmed",
    womenFirst: true,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/ELECTROGLOBAL SOLUTIONS PVT.LTD_pitch_deck_Electro Global Pitch Tide-2.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/ELECTROGLOBAL SOLUTIONS PVT.LTD_fund_utilization_plan_Proposed_Costs_and_Funding_ElectroBricks.pdf",
    website: "https://www.electroglobal.in",
    summary: "AI-powered platform for students, startups, and enterprises to design and build robotics and IoT prototypes faster.",
    highlights: ["Female co-founder", "Deeptech education/tooling", "Low capital ask"],
  },
  datnass: {
    company: "Datnass Tech",
    founder: "Vivek Thakar",
    sector: "Cloud Infrastructure",
    ask: "₹4 Cr",
    revenue: "₹50K last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Datnass Tech Pvt Ltd_pitch_deck_DXP0064_Datnass_DistributedCloud.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Datnass Tech Pvt Ltd_fund_utilization_plan_Utlization.pdf",
    website: "https://datnass.com",
    summary: "Geo-distributed object storage cloud service aimed at resilient data storage for health care and media companies.",
    highlights: ["Sovereign cloud positioning", "15 years HPC/storage expertise", "Early revenue"],
  },
  propftx: {
    company: "PropFTX",
    founder: "Rajeev Chhabra",
    sector: "PropTech / AI / Blockchain",
    ask: "₹2 Cr",
    revenue: "₹13.5L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/PropFTX_pitch_deck_PropFTX_BridgeRound_Investor_Presentation_DeckPreseed.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/PropFTX_fund_utilization_plan_PropFTX_BridgeRound_Investor_Presentation_DeckPreseed.pdf",
    website: "https://www.propftx.com",
    summary: "Fractional premium real-estate ownership platform with AI valuation, blockchain transparency, and digital escrow.",
    highlights: ["35+ years founder real-estate experience", "Starts at ₹25K", "Regulatory complexity to diligence"],
  },
  plantstiks: {
    company: "Plantstiks",
    founder: "Nikhil",
    sector: "Recycling / Sustainability",
    ask: "₹8 Cr",
    revenue: "₹7.11 Cr noted",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "Plantstiks Updated Deck.pdf (internal upload listed in workbook)",
    fundPlan: "",
    website: "",
    summary: "Recycling-focused business. Workbook has limited descriptive fields but notes revenue, ask, market size, and internal deck.",
    highlights: ["Recycling category", "₹7.11 Cr revenue noted", "Needs working deck URL"],
  },
  vyndo: {
    company: "Vyndo / Nutrirasoi Foods",
    founder: "Komal Patel",
    sector: "Consumer FMCG / Healthy Snacks",
    ask: "₹4 Cr",
    revenue: "₹1.25 Cr last FY",
    status: "Confirmed",
    womenFirst: true,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Nutrirasoi Foods Private Limited_pitch_deck_Nurasoi Pitch Deck _compressed.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Nutrirasoi Foods Private Limited_fund_utilization_plan_Fund Utilization Plan.pdf",
    website: "https://www.vyndo.in/",
    summary: "Healthy, clean-label snacks using millets, chickpeas, and soy with accessible ₹10-₹100 price points.",
    highlights: ["Female founder", "₹1.25 Cr FY revenue", "Colossa ticket fit"],
  },
  farmlokal: {
    company: "Farmlokal",
    founder: "Abhishek Singhal",
    sector: "Logistics / Agri Marketplace",
    ask: "₹2 Cr",
    revenue: "₹20L noted",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "FarmLokal Pitch Deck.pdf (internal upload listed in workbook)",
    fundPlan: "",
    website: "https://www.farmlokal.com/",
    summary: "Supplier-first, asset-light marketplace connecting households directly with local farmers and milk vendors.",
    highlights: ["Agri/food logistics", "Subscription + commission + brand partnerships", "Ticket fits Eraya"],
  },
  cellegant: {
    company: "Cellegant Energy Systems",
    founder: "Atul Bhargav",
    sector: "Hydrogen UAV / Aerospace",
    ask: "₹5.59 Cr",
    revenue: "₹25.48L last FY",
    status: "Confirmed",
    womenFirst: false,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/Cellegant Energy Systems Private Limited_pitch_deck_20250922 Cellegant pitch deck.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/Cellegant Energy Systems Private Limited_fund_utilization_plan_fund utilisation.pdf",
    website: "https://www.cellegantenergy.com",
    summary: "Hydrogen fuel-cell powered UAV with solid-state hydrogen storage for long-duration aerospace and defence missions.",
    highlights: ["IIT Gandhinagar founder", "Defence applicability", "Hydrogen/fuel-cell deeptech"],
  },
  brhat: {
    company: "Brhat Culture Creative",
    founder: "Raghava Krishna / Reena George",
    sector: "EdTech / Cultural Knowledge",
    ask: "Not listed",
    revenue: "₹2.92 Cr last FY noted",
    status: "Confirmed",
    womenFirst: true,
    pitchDeck: "https://ihubgujarat.in/upload/pitch_deck/BRHAT CULTURE CREATIVE LLP_pitch_deck_BRHAT CULTURE CREATIVE LLP.. (1)_compressed.pdf",
    fundPlan: "https://ihubgujarat.in/upload/fund_utilization_plan/BRHAT CULTURE CREATIVE LLP_fund_utilization_plan_image (15).pdf",
    website: "",
    summary: "Education and cultural knowledge platform making Indian Knowledge Systems accessible through education, policy, and content.",
    highlights: ["Female co-founder", "₹2.92 Cr revenue noted", "EdTech/culture category"],
  },
};

const investorProfiles = [
  {
    id: "lead",
    name: "Lead Invest",
    contact: "Tanisha",
    designation: "Investment Manager",
    email: "tanisha@leadinvest.in",
    mobile: "9769424574",
    ticket: "₹10L - ₹1 Cr",
    sector: "Software / Tech",
    color: "#1a56db",
    tag: "Angel Network · Early Stage",
    thesis: "Broad early-stage angel platform. Best fit is software-first, scalable technology with clear founder-market fit and syndication potential.",
    order: ["vision", "rk", "humlog", "fusion", "datnass", "techphosis", "egpt", "propftx", "farmlokal", "itx", "dopar", "igo", "svan", "brhat", "omtv", "blue", "torchit", "cellegant", "star", "vyndo", "sharvion", "plantstiks"],
  },
  {
    id: "eraya",
    name: "Eraya Capital",
    contact: "Mr. Samarth Gupta",
    designation: "Investment Analyst",
    email: "samarth2001.gupta@gmail.com",
    mobile: "8076219093",
    ticket: "₹50L - ₹3 Cr",
    sector: "Technology",
    color: "#2563eb",
    tag: "Family Office · KCT Group",
    thesis: "Single-family office with long-term, research-led capital. KCT roots make logistics, infrastructure, technology, and responsible-growth businesses especially relevant.",
    order: ["vision", "rk", "farmlokal", "techphosis", "cellegant", "humlog", "propftx", "fusion", "datnass", "dopar", "star", "sharvion", "igo", "svan", "itx", "egpt", "vyndo", "brhat", "torchit", "omtv", "blue", "plantstiks"],
  },
  {
    id: "colossa",
    name: "Colossa Ventures",
    contact: "Anuj Kokate",
    designation: "AVP",
    email: "Anuj.k@colossaventures.com",
    mobile: "7666568913",
    ticket: "₹4 Cr - ₹8 Cr",
    sector: "Healthcare · Fintech · Climate · Consumer",
    color: "#0f4db8",
    tag: "SEBI Cat II AIF · WomenFirst",
    thesis: "WomenFirst strategy across healthcare, fintech, climate/cleantech, deeptech, and consumer. Best fit combines sector alignment, women-led or women-beneficiary angle, and ₹4-8 Cr round size.",
    order: ["torchit", "vyndo", "itx", "blue", "sharvion", "cellegant", "dopar", "plantstiks", "fusion", "brhat", "humlog", "egpt", "farmlokal", "svan", "igo", "vision", "propftx", "rk", "omtv", "techphosis", "datnass", "star"],
  },
];

const fitColors = {
  Elite: { bg: "#e8f0fe", text: "#1a56db", border: "#c3d3f7" },
  High: { bg: "#eff6ff", text: "#2563eb", border: "#bfdbfe" },
  Medium: { bg: "#f7f7f5", text: "#3a3a3a", border: "#e0e0dc" },
  Watch: { bg: "#ffffff", text: "#888888", border: "#e0e0dc" },
};

function scoreFor(rank) {
  return Math.max(42, 99 - (rank - 1) * 3);
}

function fitForScore(score) {
  if (score >= 90) return "Elite";
  if (score >= 78) return "High";
  if (score >= 62) return "Medium";
  return "Watch";
}

function rationaleFor(investorId, startup, rank) {
  const top = rank <= 5;
  if (investorId === "lead") {
    return top
      ? `${startup.company} is prioritized for Lead Invest because it has a software, tech, or scalable platform angle that can fit an angel/co-investment conversation. ${startup.summary}`
      : `${startup.company} is lower for Lead Invest because the sector, ticket size, or current data quality is less aligned with a software-first early-stage thesis. ${startup.summary}`;
  }
  if (investorId === "eraya") {
    return top
      ? `${startup.company} is prioritized for Eraya because it connects to technology, logistics, infrastructure, deeptech, or long-horizon strategic value. ${startup.summary}`
      : `${startup.company} remains on the list, but ranks lower for Eraya due to weaker technology/logistics overlap or incomplete investment data. ${startup.summary}`;
  }
  return top
    ? `${startup.company} is prioritized for Colossa because it fits healthcare, consumer, climate, deeptech, or WomenFirst criteria, with stronger round-size alignment. ${startup.summary}`
    : `${startup.company} ranks lower for Colossa because the WomenFirst, sector, or ₹4-8 Cr ticket fit is weaker. ${startup.summary}`;
}

function buildInvestors() {
  return investorProfiles.map((investor) => ({
    ...investor,
    priorities: investor.order.map((id, index) => {
      const rank = index + 1;
      const score = scoreFor(rank);
      const startup = startupData[id];
      return {
        ...startup,
        id,
        rank,
        fitScore: score,
        fit: fitForScore(score),
        rationale: rationaleFor(investor.id, startup, rank),
      };
    }),
  }));
}

const ScoreBar = ({ score, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 124 }}>
    <div style={{ flex: 1, height: 6, background: "#f7f7f5", borderRadius: 3, overflow: "hidden" }}>
      <div style={{ width: `${score}%`, height: "100%", background: `linear-gradient(90deg, ${color}99, ${color})`, borderRadius: 3 }} />
    </div>
    <span style={{ fontSize: 12, color, fontWeight: 800, minWidth: 30 }}>{score}</span>
  </div>
);

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 720;
  });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 720);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return isMobile;
}

const LinkRow = ({ label, url, color }) => {
  if (!url) return null;
  const isHttp = url.startsWith("http");
  return (
    <div style={{ fontSize: 11, background: "#ffffff", border: "1px solid #e0e0dc", borderRadius: 6, padding: "6px 10px", color: "#888888", wordBreak: "break-word" }}>
      <span style={{ color: "#3a3a3a", fontWeight: 700 }}>{label}: </span>
      {isHttp ? (
        <a href={url} target="_blank" rel="noreferrer" style={{ color, textDecoration: "none" }}>
          {url.length > 80 ? `${url.slice(0, 80)}...` : url}
        </a>
      ) : (
        <span>{url}</span>
      )}
    </div>
  );
};

const StartupCard = ({ startup, investorColor }) => {
  const [expanded, setExpanded] = useState(false);
  const fit = fitColors[startup.fit];
  const isMobile = useIsMobile();

  return (
    <div style={{ background: "#ffffff", border: `1px solid ${expanded ? `${investorColor}66` : "#e0e0dc"}`, borderRadius: 14, marginBottom: 10, overflow: "hidden", boxShadow: expanded ? `0 8px 30px ${investorColor}22` : "none" }}>
      <div onClick={() => setExpanded(!expanded)} style={{ padding: isMobile ? "14px" : "14px 18px", cursor: "pointer", display: "flex", alignItems: isMobile ? "flex-start" : "center", gap: 12, flexWrap: isMobile ? "wrap" : "nowrap" }}>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: `${investorColor}18`, border: `2px solid ${investorColor}66`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: investorColor, flexShrink: 0 }}>
          #{startup.rank}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#111111" }}>{startup.company}</span>
            {startup.womenFirst && (
              <span style={{ fontSize: 10, background: "#e8f0fe", color: "#1a56db", border: "1px solid #c3d3f7", borderRadius: 4, padding: "1px 7px", fontWeight: 800 }}>WOMENFIRST SIGNAL</span>
            )}
            <span style={{ fontSize: 10, background: fit.bg, color: fit.text, border: `1px solid ${fit.border}`, borderRadius: 4, padding: "1px 8px", fontWeight: 800 }}>{startup.fit}</span>
          </div>
          <div style={{ fontSize: 11, color: "#888888", marginTop: 3 }}>{startup.founder} · {startup.sector}</div>
        </div>
        <div style={{ textAlign: isMobile ? "left" : "right", flexShrink: 0, width: isMobile ? "100%" : "auto", paddingLeft: isMobile ? 50 : 0 }}>
          <ScoreBar score={startup.fitScore} color={investorColor} />
          <div style={{ fontSize: 11, color: "#888888", marginTop: 4 }}>Ask: {startup.ask}</div>
        </div>
        <div style={{ color: "#888888", fontSize: 16, transform: expanded ? "rotate(180deg)" : "none", transition: "transform 0.2s", marginLeft: "auto" }}>⌄</div>
      </div>

      {expanded && (
        <div style={{ padding: isMobile ? "0 14px 14px" : "0 18px 16px", borderTop: "1px solid #e0e0dc" }}>
          <p style={{ fontSize: 13, color: "#3a3a3a", lineHeight: 1.7, margin: "14px 0 12px" }}>{startup.rationale}</p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
            {startup.highlights.map((h) => (
              <span key={h} style={{ fontSize: 11, background: "#f7f7f5", color: "#3a3a3a", border: "1px solid #d7d7d2", borderRadius: 20, padding: "3px 10px" }}>{h}</span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: 8, fontSize: 11, marginBottom: 12 }}>
            <div style={{ background: "#f7f7f5", borderRadius: 8, padding: "8px 12px" }}><div style={{ color: "#888888" }}>REVENUE</div><div style={{ color: "#3a3a3a", fontWeight: 700 }}>{startup.revenue}</div></div>
            <div style={{ background: "#f7f7f5", borderRadius: 8, padding: "8px 12px" }}><div style={{ color: "#888888" }}>STATUS</div><div style={{ color: "#4ade80", fontWeight: 700 }}>{startup.status}</div></div>
            <div style={{ background: "#f7f7f5", borderRadius: 8, padding: "8px 12px" }}><div style={{ color: "#888888" }}>SCORE</div><div style={{ color: investorColor, fontWeight: 800 }}>{startup.fitScore}/100</div></div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <LinkRow label="Pitch Deck" url={startup.pitchDeck} color={investorColor} />
            <LinkRow label="Fund Plan" url={startup.fundPlan} color={investorColor} />
            <LinkRow label="Website" url={startup.website} color={investorColor} />
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const investors = useMemo(buildInvestors, []);
  const [activeInvestor, setActiveInvestor] = useState("lead");
  const investor = investors.find((i) => i.id === activeInvestor);
  const isMobile = useIsMobile();

  return (
    <div style={{ minHeight: "100vh", background: "#f2f2f0", fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, sans-serif", paddingBottom: 40 }}>
      <div style={{ background: "linear-gradient(180deg, #ffffff 0%, #f2f2f0 100%)", borderBottom: "1px solid #e0e0dc", padding: isMobile ? "24px 16px 20px" : "30px 28px 24px" }}>
        <div style={{ fontSize: 11, color: "#888888", letterSpacing: 3, marginBottom: 6, textTransform: "uppercase" }}>Startup Rise Demo Day · 28-29 April 2026</div>
        <div style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontSize: isMobile ? 34 : 42, lineHeight: 1.05, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em" }}>Investor Priority Intelligence</div>
        <div style={{ fontSize: 13, color: "#888888", marginTop: 4 }}>All 22 startups ranked for Lead Invest, Eraya Capital, and Colossa Ventures.</div>
      </div>

      <div style={{ display: "flex", gap: 0, padding: isMobile ? "0 12px" : "0 28px", borderBottom: "1px solid #e0e0dc", background: "#ffffff", overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        {investors.map((inv) => (
          <button key={inv.id} onClick={() => setActiveInvestor(inv.id)} style={{ padding: "14px 20px", background: "none", border: "none", borderBottom: activeInvestor === inv.id ? `3px solid ${inv.color}` : "3px solid transparent", cursor: "pointer", fontSize: 13, fontWeight: activeInvestor === inv.id ? 800 : 600, color: activeInvestor === inv.id ? inv.color : "#888888", whiteSpace: "nowrap" }}>
            {inv.name}
          </button>
        ))}
      </div>

      <div style={{ padding: isMobile ? "16px 12px 0" : "20px 28px 0" }}>
        <div style={{ background: `linear-gradient(135deg, ${investor.color}16, ${investor.color}05)`, border: `1px solid ${investor.color}33`, borderRadius: 18, padding: isMobile ? "16px" : "18px 22px", marginBottom: 20, display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(220px, 1fr) minmax(260px, 2fr) minmax(180px, 0.8fr)", gap: isMobile ? 14 : 20 }}>
          <div>
            <div style={{ fontSize: 10, color: investor.color, letterSpacing: 2, marginBottom: 6, textTransform: "uppercase" }}>{investor.tag}</div>
            <div style={{ fontSize: 19, fontWeight: 900, color: "#111111" }}>{investor.contact}</div>
            <div style={{ fontSize: 12, color: "#888888", marginTop: 2 }}>{investor.designation} · {investor.name}</div>
            <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
              <div><div style={{ fontSize: 9, color: "#888888", letterSpacing: 2 }}>TICKET</div><div style={{ fontSize: 13, color: investor.color, fontWeight: 800 }}>{investor.ticket}</div></div>
              <div><div style={{ fontSize: 9, color: "#888888", letterSpacing: 2 }}>FOCUS</div><div style={{ fontSize: 13, color: investor.color, fontWeight: 800 }}>{investor.sector}</div></div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#3a3a3a", lineHeight: 1.7 }}>{investor.thesis}</div>
          <div style={{ fontSize: 12, color: "#888888" }}>
            <div>{investor.email}</div>
            <div style={{ marginTop: 4 }}>+91 {investor.mobile}</div>
            <div style={{ marginTop: 12, color: investor.color, fontWeight: 800 }}>{investor.priorities.length} startups ranked</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#888888" }}>Fit bands:</span>
          {Object.entries(fitColors).map(([label, c]) => (
            <span key={label} style={{ fontSize: 10, background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: 4, padding: "2px 8px", fontWeight: 800 }}>{label}</span>
          ))}
          <span style={{ fontSize: 10, color: "#888888", marginLeft: 8 }}>Click a card for rationale and document links.</span>
        </div>

        {investor.priorities.map((startup) => (
          <StartupCard key={`${investor.id}-${startup.id}`} startup={startup} investorColor={investor.color} />
        ))}
      </div>
    </div>
  );
}
