// EDIT THIS FILE to update your website. You don't need to touch the others.

const profile = {
  name: "Nur Ezzati",
  intro: "I build dashboards, automate repetitive work and turn raw data into answers.",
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
      "Sample text: tracks value added, employment, total hours worked, and labour productivity across sectors and sub-sectors.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: visualizes population by citizenship, gender, and age group alongside district GDP by economic activity.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
    ],
    link: "",
  },
  {
    id: "hrms-training-cost",
    title: "HRMS Training Cost Analysis",
    category: "Dashboard",
    summary: "Overview of training expenses across course fees, venue, refreshments, and transport.",
    tags: ["Power BI", "HR"],
    date: "2026",
    image: "3. hrms.png",
    powerbi: `<iframe title="hrms r1" width="600" height="373.5" src="https://app.powerbi.com/view?r=eyJrIjoiNDA1Yjc4ZGYtN2E3OC00ZmM0LWIyZGQtOWVhM2RhNmQ1MWZjIiwidCI6IjA5ODhiNDEwLTdkMDctNDBjNC05Mzk2LTdlNzI0NzUwNmFmMiJ9&pageName=c4da56441d0698c901fb" frameborder="0" allowFullScreen="true"></iframe>`,
    details: [
      "Sample text: breaks down training costs by expense code, training category, department, and internal vs. external spend.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: monitors incidents, service requests, and purchase PRs with filters for date, category, priority, and technician.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: explores employee turnover rates, counselling sessions, and hiring trends over time with gender and office filters.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: compares the split between movies and TV shows across global markets, genres, ratings, and release trends.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: analyses overall rating, cabin staff service, entertainment, food, ground service, and seat comfort.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: compares spending and saving breakdowns against monthly targets across multiple years.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: compares gaming hardware and accessory sales performance by product and month from 2019 to 2021.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: compares City Hotel and Resort Hotel performance across countries and reservation dates.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: highlights daily presence, WFH, and sick leave trends by day of the week with monthly filters.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
    ],
    link: "",
  },
  {
    id: "resonance-electronics",
    title: "Resonance Electronics Sales Dashboard",
    category: "Dashboard",
    summary: "Sales performance summary covering total revenue, orders, monthly trends, and categories.",
    tags: ["Power BI", "Sales"],
    date: "2026",
    image: "11. maven.png",
    powerbi: `<iframe width="402" height="346" frameborder="0" scrolling="no" src="https://brightdatasolution-my.sharepoint.com/personal/zatiworks_brightdatasolution_onmicrosoft_com/_layouts/15/Doc.aspx?sourcedoc={198197ae-02c8-4dcf-9f17-3c908141684c}&action=embedview&wdAllowInteractivity=False&wdHideGridlines=True&wdHideHeaders=True&wdDownloadButton=True&wdInConfigurator=True&wdInConfigurator=True"></iframe>`,
    details: [
      "Sample text: analyses revenue and order volume by product category with interactive country and date filters.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: compares downtime across manufacturing sites and pinpoints high-risk equipment such as laser cutters and welders.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
    ],
    link: "",
  },

  // ---------- Automation projects ----------
  {
    id: "commentary-tracker",
    title: "Commentary Tracker",
    category: "Automation",
    summary: "Sample text: runs on a schedule, checks an Excel table and builds a summary of the matching rows.",
    tags: ["Power Automate", "Excel"],
    date: "2026",
    image: "13a. commentary.png",
    gif: "13b. commentary.gif",
    details: [
      "Sample text: describe what starts the flow, what it checks, and who receives the result.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
    ],
    link: "",
  },
  {
    id: "labour-productivity-monitor",
    title: "Labour Productivity Performance Monitor",
    category: "Automation",
    summary: "Sample text: describe what this automation monitors.",
    tags: ["Add your tools"],
    date: "2026",
    image: "14a. labour.png",
    gif: "14b. labour.gif",
    details: [
      "Sample text: describe what the monitor checks, how often it runs, and what happens next.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
    ],
    link: "",
  },
  {
    id: "customer-analysis-pipeline",
    title: "Customer Analysis Pipeline",
    category: "Automation",
    summary: "Sample text: describe what this pipeline does with customer data.",
    tags: ["Add your tools"],
    date: "2026",
    image: "15a. customer.png",
    gif: "15b. customer.gif",
    details: [
      "Sample text: describe where the data comes from, how it is processed, and where it ends up.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "Sample text: describe the data you used, the model you chose, and how accurate it is.",
      "Replace this text with the problem you were solving, how you built it, and the result.",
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
      "This project turns raw sales, customer and product data into insights using SQL, from first exploration to customer and product reports.",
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
        output: "sql-02.png",
      },
      {
        title: "Date range exploration",
        description: "Finds the first and last order dates and how many months of sales the data covers. It also finds the ages of the oldest and youngest customers.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/03_date_range_exploration.sql",
        output: "sql-03.png",
      },
      {
        title: "Key measures",
        description: "Calculates the main business totals, such as sales, items sold, average price, orders, products and customers. The last query combines them into one summary report.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/04_measures_exploration.sql",
        output: "sql-04.png",
      },
      {
        title: "Magnitude analysis",
        description: "Compares totals across groups: customers by country and gender, products and average cost by category, and revenue by category and customer. It shows where most of the business comes from.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/05_magnitude_analysis.sql",
        output: "sql-05.png",
      },
      {
        title: "Ranking analysis",
        description: "Ranks the best and worst products by revenue, the top 10 customers, and the customers with the fewest orders. It compares a simple TOP query with a more flexible RANK() window function.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/06_ranking_analysis.sql",
        output: "sql-06.png",
      },
      {
        title: "Change over time",
        description: "Tracks sales, customers and quantity month by month to show trends and seasonality. It does this with three different ways of grouping dates.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/07_change_over_time_analysis.sql",
        output: "sql-07.png",
      },
      {
        title: "Cumulative analysis",
        description: "Uses window functions to build a running total of sales by year, along with a moving average price. This shows whether the business is growing over time.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/08_cumulative_analysis.sql",
        output: "sql-08.png",
      },
      {
        title: "Product performance by year",
        description: "Compares each product's yearly sales with its own average and with the previous year. Each result is labelled as above or below average, and as an increase or decrease.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/09_performance_analysis.sql",
        output: "sql-09.png",
      },
      {
        title: "Data segmentation",
        description: "Groups products into cost ranges, and customers into VIP, Regular and New based on their spending and history. It then counts how many fall into each group.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/10_data_segmentation.sql",
        output: "sql-10.png",
      },
      {
        title: "Part-to-whole analysis",
        description: "Works out what percentage of total sales each product category contributes. This shows which categories the business depends on most.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/11_part_to_whole_analysis.sql",
        output: "sql-11.png",
      },
      {
        title: "Customer report",
        description: "Combines customer details, age groups, segments and order history into one reusable view. It includes measures such as recency, average order value and average monthly spend.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/12_report_customers.sql",
        output: "sql-12.png",
      },
      {
        title: "Product report",
        description: "Combines product details, sales performance and customer reach into one reusable view. Products are labelled High-Performer, Mid-Range or Low-Performer based on their revenue.",
        script: "https://github.com/nurezzati/Customer-Insights-and-Sales-Performance-Analysis-Using-SQL/blob/main/scripts/13_report_products.sql",
        output: "sql-13.png",
      },
    ],
  },
];
