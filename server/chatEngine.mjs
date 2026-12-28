import { knowledgeBase, starterQuestions } from './knowledgeBase.mjs';

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'do', 'does', 'for', 'from',
  'how', 'i', 'in', 'is', 'it', 'me', 'my', 'of', 'on', 'or', 'please', 'tell', 'that',
  'the', 'their', 'there', 'this', 'to', 'us', 'what', 'when', 'where', 'which', 'who',
  'with', 'you', 'your', 'about', 'want', 'know', 'give', 'more', 'details', 'info', 'information',
]);

const SYNONYM_MAP = {
  bcom: 'b.com commerce',
  bsc: 'b.sc science',
  bda: 'business data analytics b.com',
  bba: 'business administration management',
  bca: 'computer applications software programming',
  mcom: 'm.com postgraduate master commerce',
  teacher: 'faculty',
  teachers: 'faculty',
  professor: 'faculty',
  professors: 'faculty',
  hod: 'faculty departments',
  job: 'placement careers',
  jobs: 'placements careers',
  salary: 'placements',
  recruiter: 'recruiting companies placements',
  recruiters: 'recruiting companies placements',
  company: 'recruiting companies placements',
  companies: 'recruiting companies placements',
  fee: 'fees admission refund',
  fees: 'fees admission refund',
  apply: 'admission application procedure',
  join: 'admission application procedure',
  enroll: 'admission application procedure',
  docs: 'documents checklist',
  document: 'documents checklist',
  marksheet: 'marks card documents',
  location: 'contact address rajajinagar',
  where: 'contact address rajajinagar',
  phone: 'contact phone',
  number: 'contact phone',
  email: 'contact email',
  mail: 'contact email',
  timings: 'hours timings',
  timing: 'hours timings',
  open: 'hours timings',
  lab: 'laboratories',
  labs: 'laboratories',
  gym: 'gymnasium sports',
  hostel: 'campus overview contact',
};

function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/b\.?\s*com/g, 'bcom')
    .replace(/b\.?\s*sc/g, 'bsc')
    .replace(/m\.?\s*com/g, 'mcom')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text) {
  const norm = normalizeText(text);
  const rawTokens = norm.split(' ').filter(t => t.length > 1 && !STOP_WORDS.has(t));
  const expanded = new Set(rawTokens);
  for (const token of rawTokens) {
    const syn = SYNONYM_MAP[token];
    if (syn) {
      for (const s of normalizeText(syn).split(' ')) {
        if (s.length > 1) expanded.add(s);
      }
    }
  }
  return Array.from(expanded);
}

function boundedLevenshtein(a, b, maxDist = 2) {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  if (a === b) return 0;
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    let minRow = dp[0];
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = temp;
      if (dp[j] < minRow) minRow = dp[j];
    }
    if (minRow > maxDist) return maxDist + 1;
  }
  return dp[b.length];
}

function fuzzyTokenMatch(queryToken, targetToken) {
  if (targetToken === queryToken) return 1.0;
  if (targetToken.includes(queryToken) || queryToken.includes(targetToken)) {
    return queryToken.length >= 3 ? 0.8 : 0.4;
  }
  if (queryToken.length >= 4 && targetToken.length >= 4) {
    const maxDist = queryToken.length >= 7 ? 2 : 1;
    const dist = boundedLevenshtein(queryToken, targetToken, maxDist);
    if (dist <= maxDist) return dist === 1 ? 0.92 : 0.7;
  }
  return 0;
}

/**
 * Resolve conversational context from recent turns so follow-up questions
 * ("What about commerce courses?", "What are the career opportunities?") work naturally.
 */
function buildEffectiveQuery(message, history = []) {
  const normMsg = normalizeText(message);
  const tokens = tokenize(message);
  const isFollowUp =
    tokens.length <= 4 ||
    /\b(it|its|they|them|those|this|that|above|career|careers|eligibility|eligible|apply|documents|timings|more|details)\b/.test(normMsg);

  if (!isFollowUp || !Array.isArray(history) || history.length === 0) {
    return { effectiveText: message, contextText: '' };
  }

  const recentTexts = history
    .filter(item => item && (item.role === 'user' || item.role === 'assistant') && typeof item.content === 'string')
    .slice(-4)
    .map(item => item.content);

  return {
    effectiveText: `${message} ${recentTexts.slice(-2).join(' ')}`,
    contextText: recentTexts.join(' '),
  };
}

function computeIntentBoost(normDirect, chunkId) {
  // High-precision intent routing for Admissions & Stream-specific queries
  if (/\b(document|documents|marks card|marksheet|transfer certificate|tc|migration|aadhaar|checklist)\b/.test(normDirect)) {
    if (chunkId === 'admissions-documents') return 14;
  }
  if (/\b(eligib|qualification|criteria|who can apply|minimum marks|requirement)\b/.test(normDirect)) {
    if (chunkId === 'admissions-eligibility') return 13;
  }
  if (/\b(apply|application|procedure|process|how to join|admission step|admissions open|take admission)\b/.test(normDirect)) {
    if (chunkId === 'admissions-procedure') return 12;
  }
  if (/\b(scholarship|scholarships|ssp|nsp|fee concession|financial aid|endowment)\b/.test(normDirect)) {
    if (chunkId === 'admissions-scholarships') return 13;
  }
  if (/\b(fee|fees|tuition|refund|cancellation|withdrawal)\b/.test(normDirect)) {
    if (chunkId === 'admissions-fee-refund') return 13;
  }
  if (/\b(calendar|semester|exam|schedule|internal assessment)\b/.test(normDirect)) {
    if (chunkId === 'admissions-calendar') return 12;
  }
  if (/\bcommerce\b/.test(normDirect) && !/\bbcom\b|\bmcom\b|\bbda\b/.test(normDirect)) {
    if (chunkId === 'course-bcom' || chunkId === 'course-bda' || chunkId === 'course-mcom') return 9;
  }
  if (/\bscience\b/.test(normDirect) && !/\bcomputer science\b|\bbsc\b/.test(normDirect)) {
    if (chunkId === 'course-bsc') return 9;
  }
  return 0;
}

export function retrieveKnowledge(message, history = [], topK = 4) {
  const { effectiveText, contextText } = buildEffectiveQuery(message, history);
  const directTokens = tokenize(message);
  const contextTokens = tokenize(contextText);
  const normDirect = normalizeText(message);

  const scored = knowledgeBase.map(chunk => {
    const titleWords = tokenize(chunk.title);
    const keywordWords = chunk.keywords.flatMap(k => tokenize(k));
    const contentWords = tokenize(chunk.content);

    let score = computeIntentBoost(normDirect, chunk.id);

    // Exact phrase boost in keywords or title
    for (const kw of chunk.keywords) {
      const normKw = normalizeText(kw);
      if (normKw.length >= 3 && normDirect.includes(normKw)) {
        score += 5.5;
      }
    }

    // Direct query token matching
    for (const qt of directTokens) {
      let bestKw = 0;
      for (const kw of keywordWords) {
        bestKw = Math.max(bestKw, fuzzyTokenMatch(qt, kw));
      }
      let bestTitle = 0;
      for (const tw of titleWords) {
        bestTitle = Math.max(bestTitle, fuzzyTokenMatch(qt, tw));
      }
      let bestContent = 0;
      for (const cw of contentWords) {
        bestContent = Math.max(bestContent, fuzzyTokenMatch(qt, cw));
      }
      score += bestKw * 3.8 + bestTitle * 2.8 + bestContent * 1.1;
    }

    // Lighter conversational context boost for follow-up questions
    if (contextTokens.length > 0 && effectiveText !== message) {
      for (const ct of contextTokens) {
        for (const kw of keywordWords) {
          if (kw === ct) {
            score += 0.35;
            break;
          }
        }
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).filter(entry => entry.score > 0.8);
}

function isOutOfScopeOrGreeting(message) {
  const norm = normalizeText(message);
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|greetings)$/.test(norm)) {
    return 'greeting';
  }
  if (/^(thanks|thank you|thankyou|ok|okay|bye|goodbye)$/.test(norm)) {
    return 'thanks';
  }
  return null;
}

function dedupeLinks(chunks, limit = 5) {
  const seen = new Set();
  const result = [];
  for (const chunk of chunks) {
    for (const link of chunk.links || []) {
      if (!seen.has(link.href)) {
        seen.add(link.href);
        result.push(link);
        if (result.length >= limit) return result;
      }
    }
  }
  return result;
}

function dedupeFollowUps(chunks, limit = 3) {
  const seen = new Set();
  const result = [];
  for (const chunk of chunks) {
    for (const q of chunk.followUps || []) {
      if (!seen.has(q)) {
        seen.add(q);
        result.push(q);
        if (result.length >= limit) return result;
      }
    }
  }
  return result.length > 0 ? result : starterQuestions.slice(0, 3);
}

function synthesizeGroundedAnswer(message, matches) {
  const special = isOutOfScopeOrGreeting(message);
  if (special === 'greeting') {
    return {
      reply:
        "Hello! Welcome to **SJR College for Women**, Rajajinagar, Bengaluru.\n\nI'm your **SJR AI Assistant**. Ask me about **Admissions** (application steps, eligibility, required documents, scholarships, fee refund policy), **Courses** (`B.Sc`, `B.Com`, `B.Com with BDA`, `BBA`, `BCA`, `M.Com`), **Departments**, **Facilities**, **Placements**, or **Contact Details**.",
      links: [
        { label: 'Online Admission Application', href: '/admissions/online-application' },
        { label: 'Explore Academics', href: '/academics' },
      ],
      followUps: starterQuestions.slice(0, 4),
    };
  }
  if (special === 'thanks') {
    return {
      reply:
        "You're welcome! Feel free to ask anytime if you have more questions about **SJR College for Women**, admissions, courses, or campus life.",
      links: [
        { label: 'Online Admission Application', href: '/admissions/online-application' },
        { label: 'Contact Us', href: '/contact' },
      ],
      followUps: ['How can I apply for admission?', 'What courses are available?'],
    };
  }

  const norm = normalizeText(message);

  // Special check for topics not listed on the website (e.g., hostel)
  if (/\b(hostel|accommodation|boarding|pg room)\b/.test(norm)) {
    return {
      reply:
        '### Hostel & Accommodation Information\n\nDetails about on-campus hostel accommodation are not currently published on the website. Please contact the **SJR College for Women** administrative office directly for verified guidance:\n\n- **Phone:** (+91) 80 2338 1734 / 2335 9474\n- **Email:** sjrwomenscollege@gmail.com\n- **Office Hours:** Mon–Fri 8:30 AM – 3:30 PM | Sat 8:30 AM – 12:30 PM',
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Campus Overview', href: '/infrastructure/campus-overview' },
      ],
      followUps: ['What campus facilities are available?', 'How can I apply for admission?'],
    };
  }

  if (matches.length === 0) {
    return {
      reply:
        "I don't have verified information on that specific query in the **SJR College for Women** website records.\n\nFor accurate assistance, please reach out to our college office:\n- **Phone:** (+91) 80 2338 1734 / 2335 9474\n- **Email:** sjrwomenscollege@gmail.com\n- **Address:** 1/D, 59th 'C' Cross Rd, IV 'M' Block, Gopalapura, Rajajinagar, Bengaluru 560023",
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Online Admission Application', href: '/admissions/online-application' },
      ],
      followUps: starterQuestions.slice(0, 3),
    };
  }

  const primary = matches[0];
  const relevantSecondary = matches
    .slice(1, 3)
    .filter(m => m.score >= primary.score * 0.55 && m.chunk.category === primary.chunk.category);

  const usedChunks = [primary.chunk, ...relevantSecondary.map(m => m.chunk)];
  const sections = [`### ${primary.chunk.title}\n\n${primary.chunk.content}`];

  for (const extra of relevantSecondary) {
    sections.push(`### ${extra.title}\n\n${extra.content}`);
  }

  return {
    reply: sections.join('\n\n'),
    links: dedupeLinks(usedChunks, 5),
    followUps: dedupeFollowUps(usedChunks, 3),
  };
}

async function callGemini({ message, history, retrievedChunks }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const contextBlock = retrievedChunks
    .map(
      ({ chunk }, i) =>
        `[Source ${i + 1}: ${chunk.title} (${chunk.category})]\n${chunk.content}\nRelevant Links: ${chunk.links.map(l => `${l.label} -> ${l.href}`).join(', ')}`
    )
    .join('\n\n');

  const systemInstruction = `You are the official AI Assistant for Sri Jagadguru Renukacharya College for Women (SJR College for Women), Rajajinagar, Bengaluru.
Answer the visitor's question clearly, warmly, and concisely using ONLY the verified website information provided below.
Rules:
1. Never invent courses, fees, admission dates, placement statistics, faculty names, or scholarships not present in the provided sources.
2. If the answer is not in the sources, politely state that the detail is not listed on the website and direct the visitor to Contact Us (/contact) or (+91) 80 2338 1734 / sjrwomenscollege@gmail.com.
3. Format answers cleanly with short headings (###), bullet points, or numbered steps when helpful.
4. Use conversation history to understand follow-up questions naturally.

VERIFIED WEBSITE SOURCES:
${contextBlock || 'No specific source matched. Direct the user to /contact if needed.'}`;

  const contents = [];
  for (const turn of (history || []).slice(-6)) {
    if (!turn || typeof turn.content !== 'string') continue;
    contents.push({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.content.slice(0, 800) }],
    });
  }
  contents.push({ role: 'user', parts: [{ text: message }] });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.3, maxOutputTokens: 650 },
        }),
        signal: controller.signal,
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenAI({ message, history, retrievedChunks }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const contextBlock = retrievedChunks
    .map(
      ({ chunk }, i) =>
        `[Source ${i + 1}: ${chunk.title} (${chunk.category})]\n${chunk.content}\nRelevant Links: ${chunk.links.map(l => `${l.label} -> ${l.href}`).join(', ')}`
    )
    .join('\n\n');

  const messages = [
    {
      role: 'system',
      content: `You are the official AI Assistant for SJR College for Women, Rajajinagar, Bengaluru.
Answer ONLY using the verified website sources below. Never invent fees, dates, courses, or stats. Format with concise headings (###), bullets, or numbered steps. If unavailable, direct to /contact or (+91) 80 2338 1734.

VERIFIED WEBSITE SOURCES:
${contextBlock || 'No specific source matched.'}`,
    },
    ...(history || []).slice(-6).map(turn => ({
      role: turn.role === 'assistant' ? 'assistant' : 'user',
      content: String(turn.content || '').slice(0, 800),
    })),
    { role: 'user', content: message },
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 650 }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Main entry point for /api/chat.
 */
export async function generateChatResponse({ message, history = [] }) {
  const matches = retrieveKnowledge(message, history, 4);
  const special = isOutOfScopeOrGreeting(message);

  if (!special) {
    const llmReply =
      (await callGemini({ message, history, retrievedChunks: matches })) ||
      (await callOpenAI({ message, history, retrievedChunks: matches }));

    if (llmReply) {
      const topChunks = matches.map(m => m.chunk);
      return {
        reply: llmReply,
        links: dedupeLinks(topChunks, 5),
        followUps: dedupeFollowUps(topChunks, 3),
        mode: 'ai-rag',
      };
    }
  }

  const fallback = synthesizeGroundedAnswer(message, matches);
  return {
    ...fallback,
    mode: 'grounded-rag',
  };
}
