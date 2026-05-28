// ─── NyayaSaar Dummy Data ─────────────────────────────────────────────────────

export const DOCUMENT_CATEGORIES = [
  "Employment Agreement",
  "Non-Disclosure Agreement",
  "Rental / Lease Agreement",
  "Sale Deed",
  "Loan Agreement",
  "Power of Attorney",
  "Court Judgment",
  "Government Order / Notification",
];

export const dummyDocument = {
  id: "doc_001",
  name: "Employment_Agreement_TechCorp_2024.pdf",
  size: "2.4 MB",
  pages: 12,
  uploadedAt: "2024-11-15T10:30:00Z",
  category: "Employment Agreement",
  confidence: 0.94,
  preview: `This Employment Agreement ("Agreement") is entered into as of the 1st day of November, 2024, by and between TechCorp Private Limited, a company incorporated under the laws of India, having its registered office at 14th Floor, Cyber Towers, Hyderabad – 500081 (hereinafter referred to as the "Employer"), and Mr. Arjun Mehta, residing at Flat 402, Green Park Apartments, Bengaluru – 560001 (hereinafter referred to as the "Employee").

WHEREAS, the Employer desires to employ the Employee, and the Employee desires to be employed by the Employer, on the terms and conditions set forth herein:

NOW, THEREFORE, in consideration of the mutual covenants and agreements herein contained, and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the parties agree as follows:

1. POSITION AND DUTIES
The Employee shall be employed in the capacity of Senior Software Engineer and shall perform such duties as are customarily associated with such position, along with such other duties as may be assigned from time to time by the Employer.`,
};

export const dummySummary = {
  overview:
    "This Employment Agreement is a legally binding contract between TechCorp Private Limited (Employer) and Mr. Arjun Mehta (Employee), effective November 1, 2024. The agreement outlines the terms of employment for the position of Senior Software Engineer, including compensation, duties, confidentiality obligations, and termination clauses under Indian law.",
  keyPoints: [
    "Position: Senior Software Engineer at TechCorp Private Limited",
    "Annual CTC: ₹18,00,000 with performance-linked bonuses",
    "Notice period: 90 days on either side for termination",
    "Non-compete clause valid for 12 months post-employment",
    "Governing law: Laws of India; Jurisdiction: Courts of Hyderabad",
    "Probation period: 6 months from the date of joining",
    "Working hours: 9 hours/day, 5 days a week",
    "Intellectual property developed during employment belongs to the Employer",
  ],
  importantDates: [
    { label: "Agreement Date", value: "November 1, 2024" },
    { label: "Probation End", value: "May 1, 2025" },
    { label: "Annual Review", value: "October 31, 2025" },
    { label: "Non-Compete Expiry", value: "November 1, 2026" },
  ],
  parties: [
    {
      name: "TechCorp Private Limited",
      role: "Employer",
      address: "14th Floor, Cyber Towers, Hyderabad – 500081",
    },
    {
      name: "Mr. Arjun Mehta",
      role: "Employee",
      address: "Flat 402, Green Park Apartments, Bengaluru – 560001",
    },
  ],
  risks: [
    "90-day notice period may be binding in case of urgent departure",
    "12-month non-compete clause limits future employment options",
    "All IP created belongs to the employer — personal side projects may be restricted",
    "Dispute resolution is arbitration-only under Arbitration & Conciliation Act, 1996",
    "Company can terminate without notice during probation period",
  ],
};

export const dummyQAPairs = [
  {
    question: "What is this document about?",
    answer:
      "This document is an Employment Agreement between TechCorp Private Limited and Mr. Arjun Mehta. It establishes the terms and conditions of employment for the role of Senior Software Engineer, effective from November 1, 2024. The agreement covers compensation (₹18 LPA CTC), working hours, notice periods, confidentiality obligations, intellectual property rights, and dispute resolution mechanisms under Indian law.",
    category: "Document Overview",
    confidence: 0.97,
    sources: [0, 1],
  },
  {
    question: "What is the notice period?",
    answer:
      "The notice period is 90 days (approximately 3 months) on either side. This means both the Employer and the Employee must provide 90 days' written notice before terminating the employment. During the probation period (first 6 months), the company may terminate without serving the full notice period. The notice can be waived by mutual agreement or by payment in lieu of notice.",
    category: "Termination Clause",
    confidence: 0.99,
    sources: [1, 2],
  },
  {
    question: "What are my obligations?",
    answer:
      "As an employee, your key obligations under this agreement include: (1) Performing duties as Senior Software Engineer diligently; (2) Maintaining strict confidentiality of all proprietary information; (3) Assigning all intellectual property created during employment to the Employer; (4) Serving the 90-day notice period upon resignation; (5) Adhering to the 12-month non-compete clause post-employment; (6) Not engaging in any employment or consultancy that conflicts with your role.",
    category: "Employee Obligations",
    confidence: 0.95,
    sources: [2, 3],
  },
  {
    question: "Which clause talks about termination?",
    answer:
      "Termination is covered in Clause 8 of the agreement ('Termination of Employment'). It states that either party may terminate this agreement with 90 days' written notice. The Employer may also terminate immediately for cause (misconduct, breach of confidentiality, or gross negligence) without payment in lieu of notice. During the 6-month probation period, termination by the Employer requires only 7 days' notice.",
    category: "Termination Clause",
    confidence: 0.98,
    sources: [1, 3],
  },
  {
    question: "What happens if I violate this clause?",
    answer:
      "If you violate any clause of this agreement, the Employer may pursue the following remedies: (1) Immediate termination without notice pay; (2) Recovery of damages caused by the breach; (3) Injunctive relief to prevent further violation (especially for confidentiality or non-compete breaches); (4) Initiation of arbitration proceedings under the Arbitration & Conciliation Act, 1996. For IP violations, the Employer can also file a civil suit for infringement.",
    category: "Legal Consequences",
    confidence: 0.91,
    sources: [3, 4],
  },
  {
    question: "Explain this document in simple terms.",
    answer:
      "In simple terms: This is a work contract between a company (TechCorp) and an employee (Arjun Mehta). It says: You'll work as a Senior Software Engineer and earn ₹18 LPA. You need to give 3 months' notice before leaving. After leaving, you cannot join a competitor for 1 year. Anything you build at work belongs to the company. You must keep company secrets confidential. If there's a dispute, it goes to arbitration — not court directly.",
    category: "Simplified Explanation",
    confidence: 0.96,
    sources: [0, 1, 2],
  },
];

export const dummySources = [
  {
    chunkId: "chunk_001",
    pageNumber: 1,
    similarityScore: 0.97,
    text: 'This Employment Agreement ("Agreement") is entered into as of the 1st day of November, 2024, by and between TechCorp Private Limited, a company incorporated under the laws of India, having its registered office at 14th Floor, Cyber Towers, Hyderabad – 500081 (hereinafter referred to as the "Employer"), and Mr. Arjun Mehta, residing at Flat 402, Green Park Apartments, Bengaluru – 560001 (hereinafter referred to as the "Employee").',
  },
  {
    chunkId: "chunk_002",
    pageNumber: 3,
    similarityScore: 0.93,
    text: "CLAUSE 8 – TERMINATION: Either party may terminate this Agreement upon giving ninety (90) days' prior written notice to the other party. During the probationary period of six (6) months, the Employer may terminate this Agreement with seven (7) days' notice. The Employer reserves the right to terminate the Employee immediately, without notice or payment in lieu thereof, in cases of gross misconduct, breach of confidentiality, or willful negligence.",
  },
  {
    chunkId: "chunk_003",
    pageNumber: 5,
    similarityScore: 0.89,
    text: "CLAUSE 10 – NON-COMPETE: The Employee agrees that for a period of twelve (12) months following the termination of employment, they shall not, directly or indirectly, engage in, own, manage, operate, control, be employed by, or render services to any business that directly competes with the Employer's core business in the geographical regions where the Employer operates.",
  },
  {
    chunkId: "chunk_004",
    pageNumber: 6,
    similarityScore: 0.85,
    text: "CLAUSE 11 – INTELLECTUAL PROPERTY: All inventions, innovations, improvements, developments, methods, designs, analyses, reports, and all similar or related information (whether or not patentable) which relate to the Employer's actual or anticipated business, research, or development and which are conceived, developed, or made by the Employee during the period of employment shall be the exclusive property of the Employer.",
  },
  {
    chunkId: "chunk_005",
    pageNumber: 8,
    similarityScore: 0.82,
    text: "CLAUSE 14 – DISPUTE RESOLUTION: Any dispute or claim arising out of or in connection with this Agreement, or the breach, termination, or validity thereof, shall be referred to and finally resolved by arbitration in accordance with the Arbitration and Conciliation Act, 1996. The place of arbitration shall be Hyderabad, and the language of the arbitration proceedings shall be English.",
  },
];

export const dummySimplification = {
  original: `The Employee agrees that for a period of twelve (12) months following the termination of employment, they shall not, directly or indirectly, engage in, own, manage, operate, control, be employed by, provide consulting services to, participate in, or render services for any person, firm, corporation, or other business enterprise which is engaged or is planning to engage in, any business that is directly competitive with the Employer's business, within the geographical areas in which the Employer is conducting business.`,
  simplified: `After you leave this job, you cannot work for or start a competing company for 12 months (1 year). This includes: getting a job there, consulting for them, or having ownership in a rival business. This rule applies in all the same cities/regions where your current employer operates. Simply put — don't help the competition for a year after you quit.`,
  termsExplained: [
    {
      term: "Non-compete clause",
      meaning:
        "A rule that stops you from working for competing businesses after leaving your job.",
    },
    {
      term: "Directly or indirectly",
      meaning:
        "Includes both personally doing something and doing it through others (like a relative's company).",
    },
    {
      term: "Geographical areas",
      meaning:
        "The cities, states, or regions where the company currently does business.",
    },
    {
      term: "Consulting services",
      meaning:
        "Providing expert advice or help to a company, even if you're not a full-time employee.",
    },
  ],
};

export const evaluationMetrics = {
  models: [
    {
      name: "Baseline LLM",
      description: "GPT-3.5 Turbo without RAG or classification",
      color: "red",
      metrics: {
        classificationAccuracy: 61.2,
        retrievalPrecision: 0,
        sourceGrounding: 43.5,
        hallucinationRate: 38.4,
        avgResponseTime: 1.8,
      },
    },
    {
      name: "Basic RAG",
      description: "GPT-3.5 + FAISS retrieval, no legal classifier",
      color: "yellow",
      metrics: {
        classificationAccuracy: 72.8,
        retrievalPrecision: 71.3,
        sourceGrounding: 68.9,
        hallucinationRate: 22.1,
        avgResponseTime: 2.4,
      },
    },
    {
      name: "NyayaSaar (Proposed)",
      description: "Legal Classifier + RAG + Source Grounding",
      color: "green",
      metrics: {
        classificationAccuracy: 91.4,
        retrievalPrecision: 87.6,
        sourceGrounding: 89.2,
        hallucinationRate: 7.3,
        avgResponseTime: 3.1,
      },
    },
  ],
  metricDescriptions: {
    classificationAccuracy:
      "Percentage of queries correctly classified into the right legal domain (e.g., contract law, property law).",
    retrievalPrecision:
      "Precision@3: Fraction of the top 3 retrieved chunks that are actually relevant to the query.",
    sourceGrounding:
      "Percentage of answer content that can be traced back to source chunks in the document.",
    hallucinationRate:
      "Percentage of answers containing information not present in the source document.",
    avgResponseTime: "Average end-to-end response time in seconds.",
  },
};

export const suggestedQuestions = [
  "What is this document about?",
  "What is the notice period?",
  "What are my obligations?",
  "Which clause talks about termination?",
  "What happens if I violate this clause?",
  "Explain this document in simple terms.",
];

export const features = [
  {
    icon: "FileUp",
    title: "PDF Upload",
    description:
      "Drag & drop or browse to upload any Indian legal PDF document for instant analysis.",
    color: "blue",
  },
  {
    icon: "Tag",
    title: "Legal Domain Classification",
    description:
      "Automatically classifies documents into legal categories like contracts, deeds, judgments, and more.",
    color: "purple",
  },
  {
    icon: "MessageSquare",
    title: "RAG-Based Q&A",
    description:
      "Ask any question about the document and receive precise, source-grounded answers.",
    color: "cyan",
  },
  {
    icon: "FileText",
    title: "Legal Summary",
    description:
      "Generate a structured summary with key points, parties, dates, and obligations.",
    color: "gold",
  },
  {
    icon: "Sparkles",
    title: "Simplify Legal Text",
    description:
      "Paste complex legal language and get a plain-English explanation instantly.",
    color: "green",
  },
  {
    icon: "BookOpen",
    title: "Source References",
    description:
      "Every answer is grounded in specific document chunks with page references and similarity scores.",
    color: "orange",
  },
  {
    icon: "BarChart2",
    title: "Confidence Score",
    description:
      "Each classification and answer comes with a calibrated confidence score for transparency.",
    color: "teal",
  },
  {
    icon: "Shield",
    title: "Legal Disclaimer",
    description:
      "All outputs include proper legal disclaimers to ensure responsible AI-assisted research.",
    color: "red",
  },
];
