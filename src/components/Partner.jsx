import AutoScroller from "@/components/AutoScroller";

const partners = [
  {
    name: "B-ADVANCY Certification Ltd.",
    image: "/images/B-Advancy-certifitation-ltd.png",
    // url: "https://www.b-advancy.com/",
    url: "#",
  },
  {
    name: "Gooseberry BPO",
    image: "/images/Gooseberry-BPO.png",
    // url: "https://www.gooseberrybpo.agiledot.us/",
    url: "#",
  },
  {
    name: "iCrew Technologies",
    image: "/images/Icrew-Technologies.png",
    // url: "https://www.icrew.agiledot.us/",
    url: "#",
  },
  {
    name: "AgileDot",
    image: "/images/agiledot-logo.png",
    // url: "https://www.agiledot.us/",
    url: "#",
  },
];

const Partner = () => {
  return <AutoScroller heading="Our Partners" items={partners} />;
};

export default Partner;
