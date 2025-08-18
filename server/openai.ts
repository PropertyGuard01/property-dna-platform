import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "development-key"
});

export interface PolicyAnalysisRequest {
  documentText: string;
  documentMetadata?: {
    filename?: string;
    contentType?: string;
    pages?: number;
  };
}

export interface PolicyFinding {
  finding_type: "evidence" | "exclusion" | "maintenance" | "endorsement";
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  confidence: number;
  page_number?: number;
}

export interface PolicyAnalysisResponse {
  findings: PolicyFinding[];
  summary: string;
  coverage_amount?: string;
  policy_number?: string;
  provider?: string;
  effective_date?: string;
  expiry_date?: string;
}

/**
 * Analyze a policy document using OpenAI GPT-4o
 */
export async function analyzePolicyDocument(request: PolicyAnalysisRequest): Promise<PolicyAnalysisResponse> {
  const analysisPrompt = `
    Analyze this insurance policy document and extract key information and findings.
    
    Document Text:
    ${request.documentText}
    
    Please identify and categorize findings into:
    1. EVIDENCE: Confirmed coverage, benefits, and protections
    2. EXCLUSIONS: What is not covered or limited
    3. MAINTENANCE: Required maintenance or compliance activities
    4. ENDORSEMENTS: Additional coverage or modifications
    
    Also extract policy metadata like provider, policy number, coverage amounts, and dates.
    
    Format the response as JSON with this structure:
    {
      "findings": [
        {
          "finding_type": "evidence|exclusion|maintenance|endorsement",
          "title": "Brief title",
          "description": "Detailed description",
          "severity": "low|medium|high|critical", 
          "confidence": 0.95,
          "page_number": 1
        }
      ],
      "summary": "Brief overview of the policy",
      "coverage_amount": "Amount if found",
      "policy_number": "Policy number if found",
      "provider": "Insurance provider name",
      "effective_date": "YYYY-MM-DD",
      "expiry_date": "YYYY-MM-DD"
    }
    
    Assign severity based on:
    - low: informational, standard coverage
    - medium: important limitations or requirements
    - high: significant gaps or critical requirements
    - critical: major exclusions or urgent compliance needs
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert insurance policy analyst. Analyze policy documents thoroughly and extract structured findings with high accuracy."
        },
        {
          role: "user",
          content: analysisPrompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.1, // Low temperature for consistent analysis
    });

    const analysis = JSON.parse(response.choices[0].message.content || '{"findings": [], "summary": "Analysis failed"}');
    
    // Validate and sanitize the response
    return {
      findings: (analysis.findings || []).map((finding: any) => ({
        finding_type: finding.finding_type || "evidence",
        title: finding.title || "Untitled Finding",
        description: finding.description || "No description available",
        severity: finding.severity || "low",
        confidence: Math.min(1, Math.max(0, finding.confidence || 0.5)),
        page_number: finding.page_number || undefined,
      })),
      summary: analysis.summary || "Policy analysis completed",
      coverage_amount: analysis.coverage_amount || undefined,
      policy_number: analysis.policy_number || undefined,
      provider: analysis.provider || undefined,
      effective_date: analysis.effective_date || undefined,
      expiry_date: analysis.expiry_date || undefined,
    };
  } catch (error) {
    console.error("OpenAI policy analysis error:", error);
    throw new Error("Failed to analyze policy document");
  }
}

/**
 * Extract text from document using OCR (stub implementation)
 */
export async function extractDocumentText(storageKey: string): Promise<string> {
  // In production, this would use Tesseract OCR or similar
  // For now, return a placeholder that indicates OCR processing is needed
  console.log(`OCR extraction needed for document: ${storageKey}`);
  
  // Stub implementation - in production this would:
  // 1. Download document from storage
  // 2. Use OCR library (tesseract, AWS Textract, etc.)
  // 3. Return extracted text
  return "Document text extraction not yet implemented. OCR processing required.";
}

/**
 * Generate document embeddings for semantic search
 */
export async function generateDocumentEmbedding(text: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: text.substring(0, 8000), // Limit input size
    });

    return response.data[0].embedding;
  } catch (error) {
    console.error("OpenAI embedding generation error:", error);
    throw new Error("Failed to generate document embedding");
  }
}

export { openai };
