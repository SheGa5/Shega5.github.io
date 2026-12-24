/* Uzly metodiky PBM / Quantum Grid.
   Přeneseno z CubeTracku (Wix Vibe) 24. 12. 2026, aby obsah nestál na cizí
   platformě. Tady je zdroj pravdy: stav i text se mění v tomhle souboru,
   stránka si ho jen vykreslí.

   stav:  full = hotovo · light = rozpracováno · very-light = jen začato   */

window.PBM = {
  zacatek: '2026-05-01',
  skupiny: [
    { kod: 'Yellow', cislo: 1, nazev: 'Insight Architects ↔ Market Scientists ↔ Investigators', barva: '#E8C14B' },
    { kod: 'Green',  cislo: 2, nazev: 'Resource Strategists ↔ Financial Teams',                  barva: '#55C98A' },
    { kod: 'Red',    cislo: 3, nazev: 'Vision Stewards ↔ Board Members',                         barva: '#E05A6B' },
    { kod: 'Blue',   cislo: 4, nazev: 'Innovation Engineers ↔ Solution Architects',              barva: '#5AA9E6' },
    { kod: 'Orange', cislo: 5, nazev: 'Workflow Orchestrators ↔ Process Teams',                  barva: '#EE9048' },
    { kod: 'White',  cislo: 6, nazev: 'Bidding Teams ↔ Opportunity Navigators',                  barva: '#C9CCD6' }
  ],
  uzly: [
    { kod: 'Yellow-01', id: 'b0f2c1', nazev: '1. Data Collection', stav: 'very-light', text:
      'Role: Be focused on research, market analysis, and identifying opportunities or gaps in the roadmap. Provide the foundational data and insights that drive decision-making.\n\nTeam: James, Pavel, Maria, Josef' },
    { kod: 'Yellow-02', id: '', nazev: '2. Data Cleaning', stav: 'very-light', text: '' },
    { kod: 'Yellow-03', id: '', nazev: '3. Data Analysis', stav: 'very-light', text: '' },
    { kod: 'Yellow-04', id: '', nazev: '4. Market Trends', stav: 'very-light', text: '' },
    { kod: 'Yellow-05', id: '', nazev: '5. Customer Insights', stav: 'very-light', text: '' },
    { kod: 'Yellow-06', id: '', nazev: '6. Competitor Analysis', stav: 'very-light', text: '' },
    { kod: 'Yellow-07', id: '', nazev: '7. Reporting', stav: 'very-light', text: '' },
    { kod: 'Yellow-08', id: '', nazev: '8. Visualization', stav: 'very-light', text: '' },
    { kod: 'Yellow-09', id: '', nazev: '9. Recommendations', stav: 'very-light', text: '' },

    { kod: 'Green-01', id: 'febd61', nazev: '1. Budget Planning', stav: 'light', text:
      'Three critical questions for decision-making in pre-bidding budget planning — the stage where margins can still be adjusted. To be tailored to the PBM methodology and to guide Resource Strategists together with Financial Teams.' },
    { kod: 'Green-02', id: '21a528', nazev: '2. Cost Analysis', stav: 'light', text:
      '2.1 What are the primary cost components, and how do they impact overall profitability?\n(Focus on identifying major costs and their contribution to the project’s financial outcome.)\n\n2.2 Are there any inefficiencies or redundancies in the cost structure that can be optimized?\n(Helps identify areas where costs can be reduced without compromising quality or performance.)\n\n2.3 How do projected costs compare to industry benchmarks and past projects?\n(Ensures alignment with market standards and provides a frame of reference for cost realism and competitiveness.)' },
    { kod: 'Green-03', id: '16aa0a', nazev: '3. Risk Management', stav: 'light', text:
      '3.1 What are the key risks, and how likely are they to occur?\nRisk management involves identifying, evaluating, and prioritizing risks based on their likelihood and potential impact.\n\n3.2 What strategies can be implemented to mitigate or manage these risks?\nRisks can be avoided, reduced, transferred, or accepted depending on their nature and severity.\n\n3.3 How can proactive risk management optimize outcomes and support decision-making?\nEffective risk management not only minimizes threats but also maximizes opportunities, ensuring smoother operations and strategic success.' },
    { kod: 'Green-04', id: 'dce99c', nazev: '4. Investment Strategies', stav: 'light', text:
      '4.1 What is your investment goal and time horizon?\nUnderstanding your financial goals (retirement, wealth building, short-term savings) and how long you plan to invest is crucial. Long-term goals benefit from strategies like passive index investing, which allows compounding to work in your favor.\n\n4.2 What is your risk tolerance, and how can you diversify your portfolio?\nAssessing your comfort with risk helps determine the right mix of assets (stocks, bonds, ETFs). Diversification, such as balancing stock mutual funds with bond funds, can reduce risk while optimizing returns.' },
    { kod: 'Green-05', id: '', nazev: '5. Revenue Forecasting', stav: 'very-light', text: '' },
    { kod: 'Green-06', id: '', nazev: '6. Expense Tracking', stav: 'very-light', text: '' },
    { kod: 'Green-07', id: '', nazev: '7. Financial Reporting', stav: 'very-light', text: '' },
    { kod: 'Green-08', id: '', nazev: '8. Tax Compliance', stav: 'very-light', text: '' },
    { kod: 'Green-09', id: '', nazev: '9. Cash Flow Monitoring', stav: 'very-light', text: '' },

    { kod: 'Red-01', id: '', nazev: '1. Strategic Planning', stav: 'very-light', text: '' },
    { kod: 'Red-02', id: '', nazev: '2. Governance Oversight', stav: 'very-light', text: '' },
    { kod: 'Red-03', id: '', nazev: '3. Risk Assessment', stav: 'very-light', text: '' },
    { kod: 'Red-04', id: '', nazev: '4. Policy Development', stav: 'very-light', text: '' },
    { kod: 'Red-05', id: '', nazev: '5. Stakeholder Engagement', stav: 'very-light', text: '' },
    { kod: 'Red-06', id: '', nazev: '6. Performance Monitoring', stav: 'very-light', text: '' },
    { kod: 'Red-07', id: '', nazev: '7. Decision-Making Frameworks', stav: 'very-light', text: '' },
    { kod: 'Red-08', id: '', nazev: '8. Vision and Mission Alignment', stav: 'very-light', text: '' },
    { kod: 'Red-09', id: '', nazev: '9. Succession Planning', stav: 'very-light', text: '' },

    { kod: 'Blue-01', id: '536614', nazev: '1. Solution Design', stav: 'light', text: '' },
    { kod: 'Blue-02', id: '6f7736', nazev: '2. Technology Evaluation', stav: 'full', text: '' },
    { kod: 'Blue-03', id: '173fe8', nazev: '3. System Integration', stav: 'very-light', text: '' },
    { kod: 'Blue-04', id: 'ad6b4e', nazev: '4. Scalability Planning', stav: 'light', text:
      '4.1 How will the new product or process handle increased demand or usage over time without compromising performance or quality?\n(a) Criteria for acceptance: Clear strategies for scaling infrastructure, resources, or processes.\n(b) Criteria for denial: Lack of a defined plan for handling growth or evidence of potential bottlenecks.\n\n4.2 What are the cost implications of scaling this product or process, and are they sustainable in the long term?\n(a) Criteria for acceptance: Detailed cost analysis showing scalability is financially viable.\n(b) Criteria for denial: High or unpredictable scaling costs that could outweigh potential benefits.\n\n4.3 Does the technology or process architecture support modular or incremental scaling to adapt to future needs?\n(a) Criteria for acceptance: Flexible and modular design allowing for phased scaling.\n(b) Criteria for denial: Rigid architecture that requires complete overhauls for scaling.' },
    { kod: 'Blue-05', id: 'c8b9b9', nazev: '5. Security Architecture', stav: 'very-light', text: '' },
    { kod: 'Blue-06', id: 'e5665f', nazev: '6. Cloud Infrastructure Design', stav: 'very-light', text: '' },
    { kod: 'Blue-07', id: '2faaef', nazev: '7. API Development', stav: 'very-light', text: '' },
    { kod: 'Blue-08', id: '863a9e', nazev: '8. Prototyping and Testing', stav: 'very-light', text: '' },
    { kod: 'Blue-09', id: 'b9c65a', nazev: '9. Continuous Improvement', stav: 'very-light', text: '' },

    { kod: 'Orange-01', id: 'e88288', nazev: '1. Process Mapping', stav: 'very-light', text: '' },
    { kod: 'Orange-02', id: 'ea23f8', nazev: '2. Workflow Optimization', stav: 'very-light', text: '' },
    { kod: 'Orange-03', id: '', nazev: '3. Automation Implementation', stav: 'very-light', text: '' },
    { kod: 'Orange-04', id: '', nazev: '4. Quality Assurance', stav: 'very-light', text: '' },
    { kod: 'Orange-05', id: '', nazev: '5. Resource Allocation', stav: 'very-light', text: '' },
    { kod: 'Orange-06', id: '', nazev: '6. Performance Metrics Tracking', stav: 'very-light', text: '' },
    { kod: 'Orange-07', id: '', nazev: '7. Bottleneck Identification', stav: 'very-light', text: '' },
    { kod: 'Orange-08', id: '', nazev: '8. Continuous Process Improvement', stav: 'very-light', text: '' },
    { kod: 'Orange-09', id: '', nazev: '9. Documentation and Training', stav: 'very-light', text: '' },

    { kod: 'White-01', id: '', nazev: '1. Opportunity Identification', stav: 'light', text:
      '6.1.1 Is this opportunity aligned with our strategic goals and core competencies?\n(a) Criteria for acceptance: The opportunity fits within the company’s long-term vision and leverages existing strengths.\n(b) Criteria for denial: Misalignment with strategic objectives or lack of necessary expertise.\n\n6.1.2 Does this opportunity offer a sustainable competitive advantage or create significant value for the target market?\n(a) Criteria for acceptance: Clear evidence of a unique value proposition or superior advantage.\n(b) Criteria for denial: Lack of differentiation or limited market potential.\n\n6.1.3 What is the probability of success, and do we have the resources (team, time, and budget) to pursue it effectively?\n(a) Criteria for acceptance: High probability of success with sufficient resources to execute.\n(b) Criteria for denial: Low likelihood of success or insufficient resources to capitalize on the opportunity.' },
    { kod: 'White-02', id: '', nazev: '2. Proposal Development', stav: 'light', text:
      '2.1 What specific problem or need does this proposal address, and how does our solution stand out from current practices?\n(To ensure the proposal clearly identifies the gap in the market or issue being solved and highlights the unique value of the proposed solution.)\n\n2.2 Who is the target audience or decision-maker for this proposal, and how is the content tailored to meet their expectations and priorities?\n(Understanding the audience ensures the proposal is persuasive and aligned with their goals and interests.)\n\n2.3 What evidence, data, or case studies can we include to substantiate our claims and demonstrate the feasibility of our solution?\n(Backing up the proposal with credible data strengthens its persuasiveness and credibility.)' },
    { kod: 'White-03', id: '', nazev: '3. Competitor Analysis', stav: 'light', text:
      '3.1 Who are our primary competitors, and what are their strengths and weaknesses in the market?\n(This helps identify the key players, what they do well, and where they fall short, providing insights for differentiation.)\n\n3.2 What strategies or unique selling points (USPs) do competitors use to attract and retain customers?\n(Understanding their approaches can help refine your positioning and identify opportunities to stand out.)\n\n3.3 How do competitors’ pricing, product features, and customer experiences compare to ours?\n(This ensures a thorough analysis of competitive offerings and highlights areas for improvement or advantage.)' },
    { kod: 'White-04', id: '', nazev: '4. Cost Estimation', stav: 'light', text:
      '4.1 Are we using accurate and up-to-date data for material, labor, and market trends?\n(Fair cost estimation relies on staying informed about current industry trends, material costs, and labor rates. Outdated or incomplete data leads to overpaying or underestimating costs.)\n\n4.2 Have we accounted for all potential risks, uncertainties, and contingencies in the cost estimate?\n(Price fluctuations, supply chain disruptions, or unforeseen project changes can significantly impact costs. Contingencies keep the estimate realistic and fair.)\n\n4.3 How does this cost compare to benchmarks or similar projects in the market?\n(Comparing costs to industry benchmarks helps identify whether the proposed cost is competitive and fair, and ensures the team is not overpaying.)' },
    { kod: 'White-05', id: '', nazev: '5. Risk Assessment', stav: 'very-light', text: '' },
    { kod: 'White-06', id: '', nazev: '6. Compliance Review', stav: 'very-light', text: '' },
    { kod: 'White-07', id: '', nazev: '7. Client Relationship Management', stav: 'very-light', text: '' },
    { kod: 'White-08', id: '', nazev: '8. Negotiation Strategies', stav: 'very-light', text: '' },
    { kod: 'White-09', id: '', nazev: '9. Contract Finalization', stav: 'very-light', text: '' }
  ]
};
