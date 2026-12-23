// EDIT THIS FILE to update your website. You don't need to touch the others.

const profile = {
  name: "Your Name",
  intro: "I build dashboards, automate repetitive work, and turn raw data into answers.",
  // Leave a value as "" to hide that link.
  email: "",
  linkedin: "",
  github: "",
};

// Filter tabs, in order. Each project's category must match one of these.
const categories = ["Dashboard", "Automation", "Python", "SQL", "Other"];

// Projects appear in this order. To add one, copy a { ... } block and edit it.
//   id:      unique, no spaces (used in the project page's link)
//   image:   put the file in the "images" folder using this exact name (16:9 looks best)
//   powerbi: paste your Power BI link or embed code between the two backticks: `paste here`
//            (in Power BI: File > Embed report > Publish to web)
//            Delete this line to show the image on the project page instead.
//   details: each line in quotes becomes a paragraph on the project page
//   link:    optional web address of the live project or code
const projects = [
  {
    id: "sales-dashboard",
    title: "Sales performance dashboard",
    category: "Dashboard",
    summary: "Sample text: monthly sales, targets and top products on one page.",
    tags: ["Power BI", "DAX"],
    date: "2026",
    image: "sales-dashboard.png",
    powerbi: ``,
    details: [
      "Sample text: describe the problem you were solving and who it was for.",
      "Explain what you built and how you did it.",
      "Finish with the result, such as time saved or a decision it supported.",
    ],
    link: "",
  },
  {
    id: "report-automation",
    title: "Automated weekly report",
    category: "Automation",
    summary: "Sample text: collects data, refreshes the report and emails it out.",
    tags: ["Power Automate", "Excel"],
    date: "2026",
    image: "report-automation.png",
    powerbi: ``,
    details: ["Sample text: describe this project here."],
    link: "",
  },
  {
    id: "data-cleaning",
    title: "Data cleaning with Python",
    category: "Python",
    summary: "Sample text: turns messy spreadsheets into one tidy dataset.",
    tags: ["Python", "pandas"],
    date: "2026",
    image: "data-cleaning.png",
    powerbi: ``,
    details: ["Sample text: describe this project here."],
    link: "",
  },
  {
    id: "customer-analysis",
    title: "Customer analysis in SQL",
    category: "SQL",
    summary: "Sample text: queries that show who buys again, and when.",
    tags: ["SQL", "PostgreSQL"],
    date: "2026",
    image: "customer-analysis.png",
    powerbi: ``,
    details: ["Sample text: describe this project here."],
    link: "",
  },
  {
    id: "hr-dashboard",
    title: "HR headcount dashboard",
    category: "Dashboard",
    summary: "Sample text: headcount, hiring and turnover by department.",
    tags: ["Power BI", "Excel"],
    date: "2025",
    image: "hr-dashboard.png",
    powerbi: ``,
    details: ["Sample text: describe this project here."],
    link: "",
  },
  {
    id: "invoice-automation",
    title: "Invoice filing workflow",
    category: "Automation",
    summary: "Sample text: saves invoice attachments to the right folder.",
    tags: ["Power Automate", "Outlook"],
    date: "2025",
    image: "invoice-automation.png",
    powerbi: ``,
    details: ["Sample text: describe this project here."],
    link: "",
  },
  {
    id: "sales-forecast",
    title: "Sales forecast model",
    category: "Python",
    summary: "Sample text: predicts next quarter's sales from past orders.",
    tags: ["Python", "scikit-learn"],
    date: "2025",
    image: "sales-forecast.png",
    powerbi: ``,
    details: ["Sample text: describe this project here."],
    link: "",
  },
  {
    id: "budget-tracker",
    title: "Budget tracker template",
    category: "Other",
    summary: "Sample text: a spreadsheet for planning and tracking spending.",
    tags: ["Excel"],
    date: "2025",
    image: "budget-tracker.png",
    details: ["Sample text: describe this project here."],
    link: "",
  },
];
