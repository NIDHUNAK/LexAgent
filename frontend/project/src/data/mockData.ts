export interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  riskScore: number;
  riskLevel: 'High' | 'Medium' | 'Low';
  status: 'Analyzed' | 'Pending' | 'Processing';
}

export interface Clause {
  id: string;
  title: string;
  original: string;
  explanation: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  recommendation?: string;
}

export interface RiskItem {
  id: string;
  title: string;
  original: string;
  explanation: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  recommendation?: string;
}

export interface AnalysisResult {
  documentName: string;
  documentType: string;
  analysisDate: string;
  overallRiskScore: number;
  overallRiskLevel: 'High' | 'Medium' | 'Low';
  summary: string;
  keyInfo: {
    parties: string;
    agreementType: string;
    effectiveDate: string;
    payment: string;
    duration: string;
    jurisdiction: string;
  };
  risks: RiskItem[];
  clauses: Clause[];
}

export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Freelance Agreement.pdf',
    type: 'Freelance Agreement',
    uploadDate: '2026-07-15',
    riskScore: 72,
    riskLevel: 'High',
    status: 'Analyzed',
  },
  {
    id: '2',
    name: 'Rental Agreement.pdf',
    type: 'Rental Agreement',
    uploadDate: '2026-07-10',
    riskScore: 45,
    riskLevel: 'Medium',
    status: 'Analyzed',
  },
  {
    id: '3',
    name: 'NDA Agreement.pdf',
    type: 'NDA',
    uploadDate: '2026-07-05',
    riskScore: 28,
    riskLevel: 'Low',
    status: 'Analyzed',
  },
  {
    id: '4',
    name: 'Service Contract.pdf',
    type: 'Service Agreement',
    uploadDate: '2026-06-28',
    riskScore: 58,
    riskLevel: 'Medium',
    status: 'Analyzed',
  },
  {
    id: '5',
    name: 'Employment Contract.pdf',
    type: 'Employment Agreement',
    uploadDate: '2026-06-20',
    riskScore: 35,
    riskLevel: 'Low',
    status: 'Analyzed',
  },
  {
    id: '6',
    name: 'Software License Agreement.pdf',
    type: 'Contract',
    uploadDate: '2026-06-12',
    riskScore: 61,
    riskLevel: 'Medium',
    status: 'Analyzed',
  },
  {
    id: '7',
    name: 'Partnership Agreement.pdf',
    type: 'Contract',
    uploadDate: '2026-06-01',
    riskScore: 80,
    riskLevel: 'High',
    status: 'Analyzed',
  },
];

export const mockAnalysisResult: AnalysisResult = {
  documentName: 'Freelance_Service_Agreement.pdf',
  documentType: 'Freelance Service Agreement',
  analysisDate: new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  overallRiskScore: 72,
  overallRiskLevel: 'High',
  summary:
    'This agreement defines the relationship between a freelancer and a client for software development services. It covers payment terms, intellectual property ownership, confidentiality, project delivery, termination conditions, and dispute resolution. Several clauses present elevated risk for the freelancer, particularly around IP ownership and the short termination notice period.',
  keyInfo: {
    parties: 'ABC Technologies Pvt. Ltd. and John Doe',
    agreementType: 'Freelance Service Agreement',
    effectiveDate: '15 July 2026',
    payment: '₹50,000',
    duration: '6 months',
    jurisdiction: 'Chennai, Tamil Nadu, India',
  },
  risks: [
    {
      id: 'r1',
      title: 'Intellectual Property Clause',
      original:
        '"The client will retain exclusive ownership of all work created during the engagement, including all derivative works, improvements, and modifications."',
      explanation:
        'This clause transfers complete ownership of all created work to the client. The freelancer may lose the right to reuse components, showcase work in a portfolio, or reference the project in future engagements.',
      riskLevel: 'High',
      recommendation:
        'Consider clarifying whether reusable components, templates, open-source libraries, or previously developed materials remain the freelancer\'s property. Request a portfolio usage clause.',
    },
    {
      id: 'r2',
      title: 'Unlimited Liability Clause',
      original:
        '"The service provider shall be fully liable for any and all damages arising from the services rendered, including indirect, consequential, and incidental damages."',
      explanation:
        'This exposes the freelancer to unlimited financial liability for any issue that arises, including those outside their control. This is a highly unusual and risky provision.',
      riskLevel: 'High',
      recommendation:
        'Negotiate a liability cap, typically limiting liability to the total fees paid under the agreement. Exclude consequential and indirect damages entirely.',
    },
    {
      id: 'r3',
      title: 'Termination Clause',
      original:
        '"Either party may terminate this agreement with 7 days written notice without cause."',
      explanation:
        'A very short notice period of 7 days may create significant financial and project-completion risks, especially for long-term or complex engagements.',
      riskLevel: 'Medium',
      recommendation:
        'Consider negotiating a 30-day notice period to allow adequate time for work handover, final deliverables, and payment settlement.',
    },
    {
      id: 'r4',
      title: 'Payment Terms',
      original:
        '"Payment shall be made within 60 days of invoice submission upon client approval of deliverables."',
      explanation:
        'A 60-day payment window combined with client-approval dependency creates cash flow risk. Disputes about deliverable quality can delay payment indefinitely.',
      riskLevel: 'Medium',
      recommendation:
        'Negotiate for a milestone-based payment structure with 15–30 day payment windows. Define clear, objective acceptance criteria to prevent subjective disputes.',
    },
    {
      id: 'r5',
      title: 'Confidentiality Clause',
      original:
        '"Both parties must maintain strict confidentiality regarding all proprietary information, trade secrets, and business data shared during this engagement."',
      explanation:
        'This is a standard mutual confidentiality provision that protects both parties equally. It contains no unusual or one-sided terms.',
      riskLevel: 'Low',
    },
    {
      id: 'r6',
      title: 'Governing Law',
      original:
        '"This agreement shall be governed by the laws of the state of Tamil Nadu, India, and disputes shall be resolved in courts located in Chennai."',
      explanation:
        'Standard jurisdiction clause specifying Tamil Nadu law and Chennai courts. Straightforward if both parties are in the same region.',
      riskLevel: 'Low',
    },
  ],
  clauses: [
    {
      id: 'c1',
      title: 'Payment Terms',
      original:
        'The client agrees to pay the service provider ₹50,000 within 60 days of invoice submission, subject to satisfactory completion of deliverables as determined solely by the client.',
      explanation:
        'Payment is tied to the client\'s subjective satisfaction with deliverables and has a 60-day window, which is unusually long for freelance engagements and creates significant cash-flow risk.',
      riskLevel: 'Medium',
      recommendation:
        'Negotiate milestone-based payments and establish objective acceptance criteria. Request a 15-30 day payment window and late payment interest provisions.',
    },
    {
      id: 'c2',
      title: 'Intellectual Property',
      original:
        'All work product, inventions, discoveries, and improvements created by the service provider in connection with the services shall be the sole and exclusive property of the client upon full payment.',
      explanation:
        'All IP automatically transfers to the client on payment. The freelancer retains no rights to reuse code, templates, or methodologies developed during the project.',
      riskLevel: 'High',
      recommendation:
        'Carve out pre-existing IP and generic tools/frameworks. Request a limited license for portfolio use.',
    },
    {
      id: 'c3',
      title: 'Confidentiality',
      original:
        'Both parties agree to maintain confidentiality of all proprietary information and shall not disclose such information to third parties without prior written consent.',
      explanation:
        'A standard, balanced mutual NDA provision. Both parties are equally bound and protected under this clause.',
      riskLevel: 'Low',
    },
    {
      id: 'c4',
      title: 'Termination',
      original:
        'Either party may terminate this agreement with 7 days written notice. Upon termination, the client shall pay for work completed up to the termination date.',
      explanation:
        'The 7-day notice period is very short. While payment for completed work is guaranteed, a short notice may leave deliverables incomplete and create handover difficulties.',
      riskLevel: 'Medium',
      recommendation:
        'Request a 30-day notice period and include a provision for payment of work in progress and any reasonable transition costs.',
    },
    {
      id: 'c5',
      title: 'Liability',
      original:
        'The service provider shall indemnify and hold harmless the client from any claims, damages, losses, and expenses including legal fees arising from the services provided.',
      explanation:
        'A broad indemnification clause that places all risk on the service provider. Combined with unlimited liability, this is a significant risk exposure.',
      riskLevel: 'High',
      recommendation:
        'Cap indemnification at fees paid and exclude consequential damages. Ensure indemnification is mutual rather than one-sided.',
    },
    {
      id: 'c6',
      title: 'Dispute Resolution',
      original:
        'Any disputes arising out of or in connection with this agreement shall first be attempted to be resolved through good-faith negotiation, failing which through arbitration in Chennai, Tamil Nadu.',
      explanation:
        'A standard two-step dispute resolution clause with negotiation followed by arbitration. Arbitration in Chennai is straightforward if both parties are local.',
      riskLevel: 'Low',
    },
  ],
};

export const mockChatResponses: Record<string, string> = {
  termination:
    'Based on this agreement, either party can terminate with just **7 days written notice** without providing any reason. This is a very short notice period. Upon termination, you are entitled to payment for all work completed up to the termination date. I recommend negotiating this to at least 30 days.',
  ip: 'The **Intellectual Property clause** (Clause 2) states that all work created during this engagement becomes the exclusive property of the client upon full payment. This means you cannot reuse code, templates, or creative assets from this project in future work. You should negotiate a carve-out for your pre-existing tools and a portfolio usage right.',
  payment:
    'If payment is delayed, this agreement **does not include late payment penalties or interest provisions**, which is a risk for you. Payment is also contingent on client approval of deliverables — which is subjectively defined. This gives the client significant leverage to delay payment by withholding approval.',
  review:
    'The **three most critical clauses** to review carefully are: (1) the **Intellectual Property clause** — it transfers all ownership to the client with no carve-outs; (2) the **Liability clause** — it exposes you to unlimited financial liability; and (3) the **Termination clause** — the 7-day notice period is very short for a 6-month engagement.',
  default:
    'Based on my analysis of this **Freelance Service Agreement**, I found several important provisions worth noting. The document contains 2 high-risk clauses related to intellectual property and liability, and 2 medium-risk clauses around termination and payment terms. I recommend consulting a legal professional before signing, especially regarding the IP ownership and liability provisions.',
};

export const getDocumentTypeColor = (type: string): string => {
  const colors: Record<string, string> = {
    'Freelance Agreement': 'bg-blue-100 text-blue-700',
    'Rental Agreement': 'bg-purple-100 text-purple-700',
    NDA: 'bg-green-100 text-green-700',
    'Service Agreement': 'bg-orange-100 text-orange-700',
    'Employment Agreement': 'bg-teal-100 text-teal-700',
    Contract: 'bg-gray-100 text-gray-700',
    Other: 'bg-yellow-100 text-yellow-700',
  };
  return colors[type] ?? 'bg-gray-100 text-gray-700';
};
