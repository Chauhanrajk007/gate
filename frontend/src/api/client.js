const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  // Auth
  me: () => request('/auth/me'),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  updatePreferences: (payload) =>
    request('/auth/preferences', { method: 'PATCH', body: JSON.stringify(payload) }),

  // Curriculum
  getSubjects: () => request('/subjects'),
  getSubjectBySlug: (slug) => request(`/subjects/${slug}`),
  getSubtopic: (id) => request(`/subtopics/${id}`),
  getYears: () => request('/years'),

  // Learning Notes & AI
  getNotes: (subtopicId) => request(`/notes/${subtopicId}`),
  askAiExplain: (payload) =>
    request('/ai/explain', { method: 'POST', body: JSON.stringify(payload) }),

  // Practice
  getQuestions: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.subtopicId) qs.set('subtopicId', params.subtopicId);
    if (params.year) qs.set('year', params.year);
    if (params.subjectId) qs.set('subjectId', params.subjectId);
    return request(`/questions?${qs.toString()}`);
  },
  submitAnswer: (questionId, payload) =>
    request(`/questions/${questionId}/submit`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  toggleBookmark: (questionId) =>
    request(`/questions/${questionId}/bookmark`, { method: 'POST' }),

  // Progress
  getDashboard: () => request('/progress/dashboard'),
  markSubtopicRead: (subtopicId) =>
    request(`/progress/subtopic/${subtopicId}/read`, { method: 'POST' }),
  getRevisitQuestions: () => request('/progress/revisit'),
};
