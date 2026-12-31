// EDIT THIS FILE to update your website. You don't need to touch the others.

const profile = {
  name: "Nur Ezzati",
  intro: "I build dashboards, automate repetitive work and turn raw data into answers. My projects use Power BI, Tableau, SQL, Python and Power Automate, across areas such as HR, finance, sales and operations. I focus on clear, practical solutions that save time and help people make better decisions.",
  // Leave a value as "" to hide that link.
  email: "",
  linkedin: "",
  github: "",
};

// Filter tabs, in order. Each project's category must match one of these.
const categories = ["Dashboard", "Automation", "Machine Learning", "Python", "SQL", "Other"];

// Projects appear in this order. To add one, copy a { ... } block and edit it.
//   id:      unique, no spaces (used in the project page's link)
//   image:   put the file in the "images" folder using this exact name (16:9 looks best)
//   powerbi: paste your Power BI link or embed code between the two backticks: `paste here`
//            (in Power BI: File > Embed report > Publish to web)
//            Delete this line to show the image on the project page instead.
//   gif:     shows a GIF on the project page. Put the file in the "images" folder using this
//            exact name. The card on the first page still uses "image".
//   app:     web address of a Streamlit app, to run it inside the project page
//   details: each line in quotes becomes a paragraph on the project page
//   sqlSteps: shows a description, a SQL script and its output for each step.
//            script: GitHub link to the .sql file
//            output: screenshot of the result, in the "images" folder. For more than one,
//                    use ["sql-05a.png", "sql-05b.png"]
//   link:    optional web address of the live project or code
//   linkText: optional wording for the link button
const projects = [
  {
    id: "labour-productivity",
    title: "Labour Productivity Dashboard",
    category: "Dashboard",
    summary: "Headline performance of value added, employment, and productivity with YoY and QoQ trends.",
    tags: ["Power BI", "Economics"],
    date: "2026",
    image: "1. labour.png",
    powerbi: `<iframe title="labour kpi v7" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiNDA0MjM0OTQtMmRiZi00NGY0LWEzMTAtNjE2ZWEyZTNhYzQ4IiwidCI6Ijg5MTBlMjEwLWE0NDEtNGJkYS1iYzE4LTgyNGM2MmJhM2IwNiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "Labour productivity shows how much value each worker, or each hour of work, adds to the economy. This dashboard brings value added, employment, hours worked and productivity onto one page, with year-on-year and quarter-on-quarter changes.",
      "Users can filter by year, quarter and sector, or open the industry pages for more detail across 5 sectors and 28 sub-sectors. The trend charts make the sharp drop in 2020 and the rebound in 2021 easy to spot.",
    ],
    link: "",
  },
  {
    id: "petaling-jaya-profile",
    title: "Petaling Jaya Demographic & GDP Profile",
    category: "Dashboard",
    summary: "Demographic profile and GDP breakdown by economic activity for Petaling Jaya.",
    tags: ["Power BI", "Demographics"],
    date: "2026",
    image: "2. pj.png",
    powerbi: `<iframe title="factsheet dashboard" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiZTUwN2QwMzAtOTZmOS00NmVkLWJkY2EtODE5MGZhOTRiMmRiIiwidCI6IjA5ODhiNDEwLTdkMDctNDBjNC05Mzk2LTdlNzI0NzUwNmFmMiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard, designed in Malay, gives a quick profile of Petaling Jaya: its population by citizenship, gender and age, and its GDP by economic activity. It uses the 2025 population estimates for Selangor and district GDP figures up to 2020.",
      "The population is getting older. The share of people aged 65 and above rose from 7.2% in 2020 to 9.0% in 2025, while the share aged 0 to 14 fell from 21.5% to 19.1%. District GDP grew 8.7% in 2019, then shrank 6.0% in 2020.",
    ],
    link: "",
  },
  {
    id: "hrms-training-cost",
    title: "HRMS Analytics Dashboard",
    category: "Dashboard",
    summary: "HR dashboard covering training, time off, bonus, leave, claims, overtime, payroll and increments.",
    tags: ["Power BI", "HR"],
    date: "2026",
    image: "3. hrms.png",
    powerbi: `<iframe title="hrms r1" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiNDA1Yjc4ZGYtN2E3OC00ZmM0LWIyZGQtOWVhM2RhNmQ1MWZjIiwidCI6IjA5ODhiNDEwLTdkMDctNDBjNC05Mzk2LTdlNzI0NzUwNmFmMiJ9&pageName=c4da56441d0698c901fb" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard brings eight areas of HR into one place: training, time off, bonus, leave, claims, overtime, payroll and increments. A side menu lets users move between them.",
      "The training page, for example, breaks down costs by expense type, training category and department, and compares internal with external spending.",
    ],
    link: "",
  },
  {
    id: "it-service-desk",
    title: "IT Service Desk Operations Dashboard",
    category: "Dashboard",
    summary: "Tracks ticket volume, SLA compliance, first call resolution, and technician workload.",
    tags: ["Power BI", "IT Operations"],
    date: "2026",
    image: "4. it ticket.png",
    powerbi: `<iframe title="it ticket demo v1" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiMmRjZTYxZjItOTk5Yy00NmNiLTg2MzYtNDc2MDQyZTUyYWI0IiwidCI6Ijg5MTBlMjEwLWE0NDEtNGJkYS1iYzE4LTgyNGM2MmJhM2IwNiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard helps an IT service desk see how busy it is and whether it is meeting its targets. It covers 1,462 tickets, with filters for date, category, request type, priority and technician.",
      "SLA compliance is strong at 99.6%, against a target of 95%. Two areas need attention: first call resolution is 75%, below the 80% target, and 13.7% of calls are abandoned, against a target of under 5%. Application issues are the largest category, with 720 tickets.",
    ],
    link: "",
  },
  {
    id: "hr-attrition-summary",
    title: "HR Attrition Analysis Dashboard",
    category: "Dashboard",
    summary: "Attrition analysis showing active vs. resigned employees by role, education, and department.",
    tags: ["Power BI", "HR"],
    date: "2026",
    image: "5. hr.png",
    powerbi: `<iframe title="DA08 Capstone_Nur Ezzati_HR Dashboard" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiZDkyMGQxZTMtNTJiNC00MDU2LTg0YmUtNjIyMzRiOTEzODRjIiwidCI6IjA5ODhiNDEwLTdkMDctNDBjNC05Mzk2LTdlNzI0NzUwNmFmMiJ9&pageName=afb27a304c8b0003e178" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard looks at who leaves the company, when and why. It covers 1,470 employees and compares active and resigned staff by role, education, department and counselling sessions, with filters for year, gender and office.",
      "In total, 663 employees have resigned, an attrition rate of 45%. Managers have the highest share of leavers, at about 50%, compared with 42% of executives and 43% of directors.",
    ],
    link: "",
  },
  {
    id: "netflix-content",
    title: "Netflix Content Analytics Dashboard",
    category: "Dashboard",
    summary: "Explores movies and TV shows by rating, genre, country, and year added.",
    tags: ["Power BI", "Entertainment"],
    date: "2026",
    image: "5. netflix.png",
    powerbi: `<iframe title="netflix dashboard" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiZjlmZGNlOWItNjgxNi00NzFkLWJjODktZDdlZDFjMDlhMmJlIiwidCI6Ijg5MTBlMjEwLWE0NDEtNGJkYS1iYzE4LTgyNGM2MmJhM2IwNiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard explores what is in the Netflix catalogue: 6,131 movies and 2,666 TV shows, broken down by rating, genre, country and year added. Separate movie and TV show pages and a search box help users find a title.",
      "Movies make up 70% of the catalogue, but the mix varies widely by country. About 92% of titles from India are movies, while 79% of titles from South Korea are TV shows. The number of titles added each year grew quickly after 2015 and peaked in 2019.",
    ],
    link: "",
  },
  {
    id: "british-airways-review",
    title: "British Airways Review Dashboard",
    category: "Dashboard",
    summary: "Customer ratings by country, month, and aircraft type across service metrics.",
    tags: ["Tableau", "Aviation"],
    date: "2026",
    image: "6. airways.png",
    powerbi: `<div class='tableauPlaceholder' id='viz1798096243868' style='position: relative'><noscript><a href='#'><img alt='Dashboard 1 ' src='https:&#47;&#47;public.tableau.com&#47;static&#47;images&#47;Br&#47;BritishAirwaysDashboard_17980109794140&#47;Dashboard1&#47;1_rss.png' style='border: none' /></a></noscript><object class='tableauViz'  style='display:none;'><param name='host_url' value='https%3A%2F%2Fpublic.tableau.com%2F' /> <param name='embed_code_version' value='3' /> <param name='site_root' value='' /><param name='name' value='BritishAirwaysDashboard_17980109794140&#47;Dashboard1' /><param name='tabs' value='no' /><param name='toolbar' value='yes' /><param name='static_image' value='https:&#47;&#47;public.tableau.com&#47;static&#47;images&#47;Br&#47;BritishAirwaysDashboard_17980109794140&#47;Dashboard1&#47;1.png' /> <param name='animate_transition' value='yes' /><param name='display_static_image' value='yes' /><param name='display_spinner' value='yes' /><param name='display_overlay' value='yes' /><param name='display_count' value='yes' /><param name='language' value='en-US' /></object></div>                <script type='text/javascript'>                    var divElement = document.getElementById('viz1798096243868');                    var vizElement = divElement.getElementsByTagName('object')[0];                    if ( divElement.offsetWidth > 800 ) { vizElement.style.width='1200px';vizElement.style.height='727px';} else if ( divElement.offsetWidth > 500 ) { vizElement.style.width='1200px';vizElement.style.height='727px';} else { vizElement.style.width='100%';vizElement.style.height='1477px';}                     var scriptElement = document.createElement('script');                    scriptElement.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';                    vizElement.parentNode.insertBefore(scriptElement, vizElement);                </script>`,
    details: [
      "This dashboard turns British Airways customer reviews into scores for cabin staff, entertainment, food, ground service, seat comfort and value for money. Users pick a metric, and the map, monthly trend and aircraft charts all update to match.",
      "Cabin staff service scores highest of the service areas at 3.3, while entertainment is clearly the weakest at 1.4. Filters for traveller type, seat type, aircraft and continent show where the experience differs.",
    ],
    link: "",
  },
  {
    id: "personal-finance",
    title: "Personal Finance Dashboard",
    category: "Dashboard",
    summary: "Tracks income, expenses, savings rate, and net worth with a detailed annual statement.",
    tags: ["Power BI", "Finance"],
    date: "2026",
    image: "7. finance.png",
    powerbi: `<iframe title="Finance Dashboard R1" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiMDdiMWYxNDAtY2VjYi00OWM2LTgzYzQtYTRmYTRlMmUyMGVlIiwidCI6Ijg5MTBlMjEwLWE0NDEtNGJkYS1iYzE4LTgyNGM2MmJhM2IwNiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard answers three everyday questions: do I spend and save according to what I earn, where do I spend, and how do I save? It covers January 2018 to January 2021 and compares monthly savings with a target.",
      "Over the full period, 78% of income was spent and 22% was saved. House rent is the largest expense at 40% of spending, and 72% of savings went into mutual funds. A detailed statement shows every category by year.",
    ],
    link: "",
  },
  {
    id: "gamezone-sales",
    title: "GameZone Product Sales Analysis",
    category: "Dashboard",
    summary: "Tracks overall revenue, product sales, order counts, and average order value over time.",
    tags: ["Tableau", "Retail"],
    date: "2026",
    image: "8. gamezone.png",
    powerbi: `<div class='tableauPlaceholder' id='viz1798096357601' style='position: relative'><noscript><a href='#'><img alt='Dashboard 1 ' src='https:&#47;&#47;public.tableau.com&#47;static&#47;images&#47;Ga&#47;Gamezonesalesdata-Copy&#47;Dashboard1&#47;1_rss.png' style='border: none' /></a></noscript><object class='tableauViz'  style='display:none;'><param name='host_url' value='https%3A%2F%2Fpublic.tableau.com%2F' /> <param name='embed_code_version' value='3' /> <param name='site_root' value='' /><param name='name' value='Gamezonesalesdata-Copy&#47;Dashboard1' /><param name='tabs' value='no' /><param name='toolbar' value='yes' /><param name='static_image' value='https:&#47;&#47;public.tableau.com&#47;static&#47;images&#47;Ga&#47;Gamezonesalesdata-Copy&#47;Dashboard1&#47;1.png' /> <param name='animate_transition' value='yes' /><param name='display_static_image' value='yes' /><param name='display_spinner' value='yes' /><param name='display_overlay' value='yes' /><param name='display_count' value='yes' /><param name='language' value='en-US' /></object></div>                <script type='text/javascript'>                    var divElement = document.getElementById('viz1798096357601');                    var vizElement = divElement.getElementsByTagName('object')[0];                    if ( divElement.offsetWidth > 800 ) { vizElement.style.width='1000px';vizElement.style.height='827px';} else if ( divElement.offsetWidth > 500 ) { vizElement.style.width='1000px';vizElement.style.height='827px';} else { vizElement.style.width='100%';vizElement.style.height='1177px';}                     var scriptElement = document.createElement('script');                    scriptElement.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';                    vizElement.parentNode.insertBefore(scriptElement, vizElement);                </script>`,
    details: [
      "This dashboard tracks sales of gaming products from 2019 to early 2021. It compares total revenue, revenue by product, number of orders and average order value month by month.",
      "Monthly revenue grew from about $100K in early 2019 to a peak of more than $500K in late 2020, then fell sharply in early 2021. The Nintendo Switch has the most orders, while the PlayStation 5 bundle has the highest average order value.",
    ],
    link: "",
  },
  {
    id: "hotel-revenue",
    title: "Hotel Revenue & Booking Dashboard",
    category: "Dashboard",
    summary: "Monitors sales revenue, ADR, total nights, discounts, and parking demand by hotel type.",
    tags: ["Power BI", "Hospitality"],
    date: "2026",
    image: "9. hotel.png",
    powerbi: `<iframe title="Hotel" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiMmQ2NDQ4OWYtYmViMi00YTQ0LTgxNTItYzdmYjY3ODBlNWE3IiwidCI6Ijg5MTBlMjEwLWE0NDEtNGJkYS1iYzE4LTgyNGM2MmJhM2IwNiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard compares a city hotel and a resort hotel on revenue, average daily rate, nights booked, discounts and parking demand. Users can filter by date, hotel and country.",
      "Revenue totals $29.13M and is split almost evenly: 52% from the city hotel and 48% from the resort. Parking demand is very different, though. The resort's parking percentage is about 3.4% to 3.8% each year, compared with around 1% for the city hotel.",
    ],
    link: "",
  },
  {
    id: "hr-presence-insights",
    title: "HR Presence Insights Dashboard",
    category: "Dashboard",
    summary: "Tracks attendance, work-from-home, and sick leave percentages by date and employee.",
    tags: ["Power BI", "HR"],
    date: "2026",
    image: "10. hr analytics.png",
    powerbi: `<iframe title="HR Analytics R1" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiZjQxYzU2M2UtMjBmZC00NmUxLWI0NzAtNzA0NGUzYjFhNjliIiwidCI6Ijg5MTBlMjEwLWE0NDEtNGJkYS1iYzE4LTgyNGM2MmJhM2IwNiJ9" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "This dashboard shows how often employees are present, working from home or on sick leave, by date, weekday and person. It covers April to June 2022 and helps with planning office space and staffing.",
      "Average presence is 91.83%, with 10% working from home and 1.10% on sick leave. Presence is highest on Mondays at 93.21% and lowest on Fridays at 90.19%, which is also the most popular day to work from home.",
    ],
    link: "",
  },
  {
    id: "resonance-electronics",
    title: "Resonance Electronics Sales Dashboard",
    category: "Dashboard",
    summary: "Sales performance summary covering total revenue, orders, monthly trends, and categories.",
    tags: ["Excel", "Sales"],
    date: "2026",
    image: "11. maven.png",
    powerbi: `<iframe width="402" height="346" frameborder="0" scrolling="no" src="https://brightdatasolution-my.sharepoint.com/personal/zatiworks_brightdatasolution_onmicrosoft_com/_layouts/15/Doc.aspx?sourcedoc={198197ae-02c8-4dcf-9f17-3c908141684c}&action=embedview&wdAllowInteractivity=False&wdHideGridlines=True&wdHideHeaders=True&wdDownloadButton=True&wdInConfigurator=True&wdInConfigurator=True"></iframe>`,
    details: [
      "This dashboard summarises sales for an electronics retailer: total revenue, total orders, monthly revenue, and results by product category. Users can filter by country and order date.",
      "It covers $55.8M in revenue from 26,326 orders. The view shown is filtered to Germany, where computers lead in both revenue and number of orders.",
    ],
    link: "",
  },
  {
    id: "factory-downtime",
    title: "Factory & Machine Downtime Dashboard",
    category: "Dashboard",
    summary: "Identifies unhealthy downtime counts across factories and machine device types.",
    tags: ["Tableau", "Manufacturing"],
    date: "2026",
    image: "12. factory.png",
    powerbi: `<div class='tableauPlaceholder' id='viz1798096502444' style='position: relative'><noscript><a href='#'><img alt='Dashboard 1 ' src='https:&#47;&#47;public.tableau.com&#47;static&#47;images&#47;Fa&#47;Factorydowntimedashboard_17980116930050&#47;Dashboard1&#47;1_rss.png' style='border: none' /></a></noscript><object class='tableauViz'  style='display:none;'><param name='host_url' value='https%3A%2F%2Fpublic.tableau.com%2F' /> <param name='embed_code_version' value='3' /> <param name='site_root' value='' /><param name='name' value='Factorydowntimedashboard_17980116930050&#47;Dashboard1' /><param name='tabs' value='no' /><param name='toolbar' value='yes' /><param name='static_image' value='https:&#47;&#47;public.tableau.com&#47;static&#47;images&#47;Fa&#47;Factorydowntimedashboard_17980116930050&#47;Dashboard1&#47;1.png' /> <param name='animate_transition' value='yes' /><param name='display_static_image' value='yes' /><param name='display_spinner' value='yes' /><param name='display_overlay' value='yes' /><param name='display_count' value='yes' /><param name='language' value='en-US' /></object></div>                <script type='text/javascript'>                    var divElement = document.getElementById('viz1798096502444');                    var vizElement = divElement.getElementsByTagName('object')[0];                    if ( divElement.offsetWidth > 800 ) { vizElement.style.width='1000px';vizElement.style.height='827px';} else if ( divElement.offsetWidth > 500 ) { vizElement.style.width='1000px';vizElement.style.height='827px';} else { vizElement.style.width='100%';vizElement.style.height='727px';}                     var scriptElement = document.createElement('script');                    scriptElement.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';                    vizElement.parentNode.insertBefore(scriptElement, vizElement);                </script>`,
    details: [
      "This dashboard shows where machines are failing most often. It counts unhealthy machine readings by factory and by type of machine, so maintenance teams know where to look first.",
      "Two of the four factories, Seiko and Shenzhen, account for most of the problems. Laser welders and laser cutters are by far the least reliable machines, while most other types have few or no unhealthy readings.",
    ],
    link: "",
  },

  // ---------- Automation projects ----------
  {
    id: "commentary-tracker",
    title: "Commentary Tracker",
    category: "Automation",
    summary: "Checks an Excel tracker on a schedule, sends reminders by email and Teams, and records submissions.",
    tags: ["Power Automate", "Excel", "Teams"],
    date: "2026",
    image: "14a. labour.png",
    gif: "13b. commentary.gif",
    details: [
      "This Power Automate flow follows up on commentary submissions, so nobody has to chase them by hand. It runs on a schedule, reads an Excel tracker, filters the rows that need attention and emails a summary table.",
      "It then goes through each manager in turn, sending a Teams reminder and an email with a button. When a manager clicks to confirm their submission, the flow marks the row as submitted in Excel.",
    ],
    link: "",
  },
  {
    id: "labour-productivity-monitor",
    title: "Labour Productivity Performance Monitor",
    category: "Automation",
    summary: "Refreshes a Power BI dataset when a file changes, then emails a quarterly brief with flagged sectors.",
    tags: ["Power Automate", "Power BI", "SharePoint"],
    date: "2026",
    image: "13a. commentary.png",
    gif: "14b. labour.gif",
    details: [
      "This Power Automate flow keeps labour productivity reporting up to date. When a file is added or changed in SharePoint, it refreshes the Power BI dataset, waits for it to finish, then queries the latest figures.",
      "It builds a formatted KPI table, picks out the flagged sectors and emails everything as a quarterly brief. Each refresh is also logged, so there is a record of every run.",
    ],
    link: "",
  },
  {
    id: "customer-analysis-pipeline",
    title: "Customer Analysis Pipeline",
    category: "Automation",
    summary: "Extracts customer transactions from SQL, analyses them and builds a formatted Excel report.",
    tags: ["Python", "SQL", "Excel"],
    date: "2026",
    image: "15a. customer.png",
    gif: "15b. customer.gif",
    details: [
      "This Python pipeline turns raw customer transactions into a finished Excel report with a single command. It extracts the data from a SQL database, cleans and analyses it, then builds the report.",
      "The report covers 4,853 transactions from 200 customers, worth RM44.4M in 2024. It includes monthly trends, branch and segment analysis, the top 10 customers, and 75 unusual transactions flagged for review.",
    ],
    link: "",
  },

  // ---------- Machine learning projects ----------
  {
    id: "breast-cancer-predictor",
    title: "Breast Cancer Predictor",
    category: "Machine Learning",
    summary: "Predicts whether a breast mass is benign or malignant from cell nuclei measurements.",
    tags: ["Python", "Streamlit"],
    date: "2026",
    image: "16. cancer.png",
    app: "https://cancer-prediction-app-io.streamlit.app/",
    details: [
      "This web app uses a machine learning model to predict whether a breast mass is benign or malignant, based on measurements of its cell nuclei. Users adjust the measurements with sliders, and the chart and prediction update straight away.",
      "It shows the probability of each result, not just a yes or no answer. It's a learning project and shouldn't be used in place of a professional diagnosis.",
    ],
    link: "https://cancer-prediction-app-io.streamlit.app/",
  },

  // ---------- SQL projects ----------
  {
    id: "customer-sales-sql",
    title: "Customer Insights & Sales Performance",
    category: "SQL",
    summary: "Explores customer behaviour, product performance and sales trends using SQL.",
    tags: ["SQL", "SQL Server"],
    date: "2026",
    image: "17. sql.png",
    details: [
      "This project explores a bike retailer's sales, customer and product data to find out what drives revenue and who the best customers are.",
      "I set up the database in SQL Server, loaded about 60,000 sales records, and used joins, CTEs and window functions for rankings, trends and customer segments.",
      "Bikes bring in 96% of sales, and only 1,655 of 18,484 customers qualify as VIP. The results are saved as two reusable reports, one for customers and one for products.",
    ],
    link: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL",
    linkText: "View all the code on GitHub",
    sqlSteps: [
      {
        title: "Database setup",
        description: "Creates the database, schema and three tables, then loads the customer, product and sales data from CSV files. Every later step uses these tables.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/00_init_database.sql",
        output: "17a. sql.png",
      },
      {
        title: "Database exploration",
        description: "Lists every table in the database, then checks the columns and data types of the customer table. This confirms what data is available before the analysis starts.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/01_database_exploration.sql",
        output: "17b. sql.png",
      },
      {
        title: "Dimensions exploration",
        description: "Lists the countries customers come from, and every category, subcategory and product. This shows how the data can be grouped in the later steps.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/02_dimensions_exploration.sql",
        output: "17c. sql.png",
      },
      {
        title: "Date range exploration",
        description: "Finds the first and last order dates and how many months of sales the data covers. It also finds the ages of the oldest and youngest customers.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/03_date_range_exploration.sql",
        output: "17d. sql.png",
      },
      {
        title: "Key measures",
        description: "Calculates the main business totals, such as sales, items sold, average price, orders, products and customers. The last query combines them into one summary report.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/04_measures_exploration.sql",
        output: "17e. sql.png",
      },
      {
        title: "Magnitude analysis",
        description: "Compares totals across groups: customers by country and gender, products and average cost by category, and revenue by category and customer. It shows where most of the business comes from.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/05_magnitude_analysis.sql",
        output: "17f. sql.png",
      },
      {
        title: "Ranking analysis",
        description: "Ranks the best and worst products by revenue, the top 10 customers, and the customers with the fewest orders. It compares a simple TOP query with a more flexible RANK() window function.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/06_ranking_analysis.sql",
        output: "17g. sql.png",
      },
      {
        title: "Change over time",
        description: "Tracks sales, customers and quantity month by month to show trends and seasonality. It does this with three different ways of grouping dates.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/07_change_over_time_analysis.sql",
        output: "17h. sql.png",
      },
      {
        title: "Cumulative analysis",
        description: "Uses window functions to build a running total of sales by year, along with a moving average price. This shows whether the business is growing over time.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/08_cumulative_analysis.sql",
        output: "17i. sql.png",
      },
      {
        title: "Product performance by year",
        description: "Compares each product's yearly sales with its own average and with the previous year. Each result is labelled as above or below average, and as an increase or decrease.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/09_performance_analysis.sql",
        output: "17j. sql.png",
      },
      {
        title: "Data segmentation",
        description: "Groups products into cost ranges, and customers into VIP, Regular and New based on their spending and history. It then counts how many fall into each group.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/10_data_segmentation.sql",
        output: "17k. sql.png",
      },
      {
        title: "Part-to-whole analysis",
        description: "Works out what percentage of total sales each product category contributes. This shows which categories the business depends on most.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/11_part_to_whole_analysis.sql",
        output: "17l. sql.png",
      },
      {
        title: "Customer report",
        description: "Combines customer details, age groups, segments and order history into one reusable view. It includes measures such as recency, average order value and average monthly spend.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/12_report_customers.sql",
        output: "17m. sql.png",
      },
      {
        title: "Product report",
        description: "Combines product details, sales performance and customer reach into one reusable view. Products are labelled High-Performer, Mid-Range or Low-Performer based on their revenue.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/13_report_products.sql",
        output: "17n. sql.png",
      },
      {
        title: "Report retrieval",
        description: "Retrieves the finished customer and product reports from the two views created in the previous steps.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/14_customers_products.sql", // paste the GitHub link to your .sql file between the quotes
        output: ["17o. sql.png"], // customer report, then product report
      },
    ],
  },
];
