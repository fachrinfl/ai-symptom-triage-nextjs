import { API_CONFIG } from "@/config/api";
import { RiskLevel, TriageSession } from "@/lib/types/triage";

interface BackendSessionListItem {
  id: string;
  age: number;
  gender: string;
  main_symptom: string;
  risk_level: RiskLevel | null;
  confidence_score: number | null;
  created_at: string;
}

interface BackendSessionsListResponse {
  sessions: BackendSessionListItem[];
  total: number;
  page: number;
  limit: number;
}

interface BackendQuestionOption {
  id?: string;
  label?: string;
  value: string;
}

interface BackendQuestion {
  id: string;
  text: string;
  type: string;
  options?: BackendQuestionOption[];
}

interface BackendAnswer {
  question_id: string;
  question_text: string;
  answer: string;
}

interface BackendTriageResult {
  risk_level: RiskLevel;
  confidence_score: number;
  explanations: string[];
}

interface BackendSessionDetailResponse {
  id: string;
  basic_info: {
    age: number;
    gender: string;
    main_symptom: string;
  };
  questions: BackendQuestion[];
  answers: BackendAnswer[];
  result: BackendTriageResult | null;
  created_at: string;
}

export interface GetSessionsParams {
  riskLevel?: RiskLevel | "all";
  fromDate?: string;
  toDate?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface GetSessionsResponse {
  sessions: TriageSession[];
  total: number;
  page: number;
  limit: number;
}

export const getSessions = async (
  params: GetSessionsParams
): Promise<GetSessionsResponse> => {
  const queryParams = new URLSearchParams();
  if (params.riskLevel && params.riskLevel !== "all") {
    queryParams.append("risk_level", params.riskLevel);
  }
  if (params.fromDate) {
    queryParams.append("from_date", params.fromDate);
  }
  if (params.toDate) {
    queryParams.append("to_date", params.toDate);
  }
  if (params.search) {
    queryParams.append("search", params.search);
  }
  if (params.page) {
    queryParams.append("page", params.page.toString());
  }
  if (params.limit) {
    queryParams.append("limit", params.limit.toString());
  }

  const token = localStorage.getItem("auth_token");
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(
    `${API_CONFIG.baseUrl}/admin/sessions?${queryParams}`,
    {
      headers,
    }
  );
  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = "Failed to fetch sessions";
    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.detail || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }

  const data: BackendSessionsListResponse = await response.json();

  return {
    sessions: data.sessions.map((session) => ({
      id: session.id,
      basicInfo: {
        age: session.age,
        gender: session.gender as
          | "male"
          | "female"
          | "other"
          | "prefer-not-to-say",
        mainSymptom: session.main_symptom,
      },
      questions: [],
      answers: [],
      result: session.risk_level
        ? {
            riskLevel: session.risk_level as RiskLevel,
            confidenceScore: session.confidence_score || 0,
            explanations: [],
          }
        : {
            riskLevel: "low" as RiskLevel,
            confidenceScore: 0,
            explanations: [],
          },
      createdAt: session.created_at,
    })),
    total: data.total,
    page: data.page,
    limit: data.limit,
  };
};

export const getSession = async (id: string): Promise<TriageSession | null> => {
  const token = localStorage.getItem("auth_token");
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_CONFIG.baseUrl}/admin/sessions/${id}`, {
    headers,
  });
  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    const errorText = await response.text();
    let errorMessage = "Failed to fetch session";
    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.detail || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }

  const data: BackendSessionDetailResponse = await response.json();

  return {
    id: data.id,
    basicInfo: {
      age: data.basic_info.age,
      gender: data.basic_info.gender as
        | "male"
        | "female"
        | "other"
        | "prefer-not-to-say",
      mainSymptom: data.basic_info.main_symptom,
    },
    questions: data.questions.map((q) => ({
      id: q.id,
      text: q.text,
      type: q.type as "text" | "choice",
      options: q.options?.map((opt) => ({
        id: opt.id || opt.value,
        label: opt.label || opt.value,
        value: opt.value,
      })),
    })),
    answers: data.answers.map((a) => ({
      questionId: a.question_id,
      questionText: a.question_text,
      answer: a.answer,
    })),
    result: data.result
      ? {
          riskLevel: data.result.risk_level as RiskLevel,
          confidenceScore: data.result.confidence_score || 0,
          explanations: data.result.explanations || [],
        }
      : {
          riskLevel: "low" as RiskLevel,
          confidenceScore: 0,
          explanations: [],
        },
    createdAt: data.created_at,
  };
};
