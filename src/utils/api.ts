export interface ApiResponse {
  ok: boolean;
  referenceId?: string;
  message: string;
  errors?: Record<string, string>;
}

async function postJson<T extends object>(endpoint: string, payload: T): Promise<ApiResponse> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let data: ApiResponse;
  try {
    data = (await response.json()) as ApiResponse;
  } catch {
    throw new Error('Unexpected response from the server. Please try again.');
  }

  if (!response.ok || !data.ok) {
    const err = new Error(data.message || 'Submission could not be completed.') as Error & {
      fieldErrors?: Record<string, string>;
    };
    err.fieldErrors = data.errors;
    throw err;
  }

  return data;
}

export interface JoinPayload {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  city: string;
  institution: string;
  currentStatus: string;
  interests: string[];
  motivation: string;
  consent: boolean;
}

export interface EventRegistrationPayload {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  organization: string;
  selectedEvent: string;
  notes: string;
  consent: boolean;
}

export interface PartnershipPayload {
  organizationName: string;
  contactPerson: string;
  businessEmail: string;
  phone: string;
  partnershipType: string;
  message: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const submitJoinApplication = (payload: JoinPayload) => postJson('/api/join', payload);
export const submitEventRegistration = (payload: EventRegistrationPayload) =>
  postJson('/api/events/register', payload);
export const submitPartnershipInquiry = (payload: PartnershipPayload) =>
  postJson('/api/partners', payload);
export const submitContactMessage = (payload: ContactPayload) => postJson('/api/contact', payload);
