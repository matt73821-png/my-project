export type ErrorCategory = 'All' | 'HTTP & API' | 'Auth' | 'Webhooks' | 'Logic';

export interface PreviewErrorItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<ErrorCategory, 'All'>;
  severity: 'Error' | 'Warning';
  summary: string;
  inspectFirst: string[];
  n8nCheck: string;
  nextCheck: string;
}

export const HERO_PREVIEW_ERRORS: PreviewErrorItem[] = [
  {
    id: 'err-400',
    code: 'HTTP 400',
    title: 'Error 400 — Bad Request',
    category: 'HTTP & API',
    severity: 'Error',
    summary:
      'The target API rejected the payload syntax, field type, or required headers sent by your HTTP Request node.',
    inspectFirst: [
      'Evaluated JSON body produced by n8n expressions',
      'Presence of Content-Type: application/json header',
      'Unescaped quotes or undefined values in dynamic fields',
    ],
    n8nCheck: 'HTTP Request → Send Body → Inspect resolved expression output',
    nextCheck:
      'Verify field types against the API documentation and ensure dynamic strings are safely serialized before sending.',
  },
  {
    id: 'err-401',
    code: 'HTTP 401',
    title: 'Error 401 — Unauthorized',
    category: 'Auth',
    severity: 'Error',
    summary:
      'Authentication credentials are missing, expired, malformed, or scoped to a different environment.',
    inspectFirst: [
      'Credential selection and Authorization prefix formatting',
      'OAuth2 token expiration or missing refresh scope',
      'Sandbox vs. production API base URL mismatch',
    ],
    n8nCheck: 'Credentials → Test Connection / Inspect Authorization header',
    nextCheck:
      'Confirm token validity in the provider dashboard, verify required scopes, and reconnect the credential if expired.',
  },
  {
    id: 'err-429',
    code: 'HTTP 429',
    title: 'Error 429 — Too Many Requests',
    category: 'HTTP & API',
    severity: 'Warning',
    summary:
      'The upstream API enforced a rate limit because requests exceeded its allowed volume or concurrency window.',
    inspectFirst: [
      'Response Retry-After or rate-limit reset headers when present',
      'Item count entering loops or Split In Batches nodes',
      'Concurrent executions sharing the same API key',
    ],
    n8nCheck: 'HTTP Request → Settings → Retry On Fail / Batch pacing',
    nextCheck:
      'Check provider rate-limit headers, reduce request bursts using batching and waits, and configure controlled retries.',
  },
  {
    id: 'err-webhook',
    code: 'WEBHOOK',
    title: 'Webhook troubleshooting',
    category: 'Webhooks',
    severity: 'Error',
    summary:
      'Incoming requests fail to reach the workflow, return 404, or arrive with an unexpected payload structure.',
    inspectFirst: [
      'Test URL (/webhook-test/) vs. Production URL (/webhook/)',
      'Workflow activation or publishing state for production listeners',
      'Configured HTTP method (POST vs. GET) and body format',
    ],
    n8nCheck: 'Webhook Node → Production URL → Workflow Activation State',
    nextCheck:
      'Confirm the external sender targets the active URL and uses the same HTTP method configured on the Webhook node.',
  },
  {
    id: 'err-duplicates',
    code: 'LOGIC',
    title: 'Duplicate records',
    category: 'Logic',
    severity: 'Warning',
    summary:
      'Retries, overlapping triggers, or unguarded loops can write the same record more than once downstream.',
    inspectFirst: [
      'Multiple items emitted by upstream Merge or Lookup nodes',
      'Absence of an external ID check before Create operations',
      'Sender webhook retries triggered by slow workflow responses',
    ],
    n8nCheck: 'Remove Duplicates / IF check against existing record ID',
    nextCheck:
      'Trace item counts before write nodes and consider responding promptly to webhooks or checking for existing IDs first.',
  },
];

export interface DemoTabDetail {
  id: '400' | '401' | '429' | 'webhook-404';
  tabLabel: string;
  codeLabel: string;
  title: string;
  accentType: 'error' | 'warning' | 'info';
  meaning: string;
  commonCauses: string[];
  inspectFirst: string[];
  recommendedNextStep: string;
  inspectionSnippet: {
    label: string;
    content: string;
  };
}

export const INTERACTIVE_DEMO_TABS: DemoTabDetail[] = [
  {
    id: '400',
    tabLabel: '400',
    codeLabel: 'HTTP 400 · Bad Request',
    title: 'Malformed payload or failed schema validation',
    accentType: 'error',
    meaning:
      'The server received your request, but could not process it because the request may contain malformed or invalid data, missing required fields, or incompatible parameter types.',
    commonCauses: [
      'An n8n expression resolves to undefined or an unescaped string inside raw JSON.',
      'A required field is missing, misspelled, or formatted with an unexpected data type.',
      'The Content-Type header does not match the body format required by the endpoint.',
    ],
    inspectFirst: [
      'Inspect the request body in the HTTP Request node after expressions have been evaluated.',
      'Inspect the request headers (especially Content-Type and Accept) against the API requirements.',
      'Inspect the full API error response message for field-level validation clues.',
    ],
    recommendedNextStep:
      'Check incoming fields before the HTTP Request node and ensure your JSON or body parameters match the provider schema, then re-test with sample data.',
    inspectionSnippet: {
      label: 'Example Payload Check (adapt to API schema)',
      content: `// Verify evaluated JSON values before sending\n{\n  "email": {{ JSON.stringify($json.email ?? "") }},\n  "amount": {{ Number($json.amount) || 0 }}\n}`,
    },
  },
  {
    id: '401',
    tabLabel: '401',
    codeLabel: 'HTTP 401 · Unauthorized',
    title: 'Missing, expired, or invalid authentication credentials',
    accentType: 'error',
    meaning:
      'The request lacks valid authentication credentials for the target resource, so the API refuses to authorize the operation.',
    commonCauses: [
      'An OAuth2 access token has expired or failed to refresh.',
      'The API key belongs to a different environment (sandbox vs. production) or was revoked.',
      'The Authorization header is missing a required scheme prefix (such as Bearer ) or has extra whitespace.',
    ],
    inspectFirst: [
      'Inspect the credential configuration attached to the failing node in n8n.',
      'Inspect token validity, expiration status, and granted scopes on the provider side.',
      'Verify whether the endpoint requires Header Auth, Query Auth, or OAuth2.',
    ],
    recommendedNextStep:
      'Inspect and reconnect the credential in n8n, verify the token is active with the required scopes, and confirm the endpoint URL matches the credential environment.',
    inspectionSnippet: {
      label: 'Credential Header Checklist',
      content: `Header Name:  Authorization\nExpected Val: Bearer <valid_api_token>\nCheck For:    Missing "Bearer " prefix, expired token, or trailing space`,
    },
  },
  {
    id: '429',
    tabLabel: '429',
    codeLabel: 'HTTP 429 · Too Many Requests',
    title: 'API rate limit or concurrency threshold exceeded',
    accentType: 'warning',
    meaning:
      'The request may have exceeded a rate limit enforced by the API provider for your account, IP address, or token within a rolling time window.',
    commonCauses: [
      'A node receives many items and fires requests in rapid succession.',
      'Multiple active workflows share the same API key without request pacing.',
      'Retries execute too quickly after an initial throttle response.',
    ],
    inspectFirst: [
      'Inspect the API provider rate limits (requests per second, minute, or concurrent connections).',
      'Inspect the response headers for Retry-After or X-RateLimit-Reset values when present.',
      'Inspect how many items are entering the HTTP Request node in a single execution.',
    ],
    recommendedNextStep:
      'Review provider rate-limit documentation, batch items with pauses where appropriate, and respect Retry-After headers when configuring retry behavior.',
    inspectionSnippet: {
      label: 'Rate-Limit Header Inspection',
      content: `HTTP/1.1 429 Too Many Requests\nRetry-After: 12\nX-RateLimit-Remaining: 0\n-> Inspect Retry-After header and reduce request burst size`,
    },
  },
  {
    id: 'webhook-404',
    tabLabel: 'Webhook 404',
    codeLabel: 'WEBHOOK 404 · Not Registered',
    title: 'Webhook endpoint is inactive or path does not match',
    accentType: 'info',
    meaning:
      'The webhook endpoint may not be registered on the n8n instance, or the URL being called by the external service is incorrect.',
    commonCauses: [
      'Calling the /webhook-test/ URL without actively listening for a test event in the editor.',
      'Calling the /webhook/ production URL while the workflow is inactive or unpublished.',
      'A mismatch in the HTTP method (e.g. sender uses POST while node expects GET) or path typo.',
    ],
    inspectFirst: [
      'Inspect the webhook URL configured in the external service and compare it with the n8n Webhook node.',
      'Inspect the workflow activation or publishing requirements to confirm the production listener is registered.',
      'Inspect the configured HTTP Method and Webhook Path parameters in the node settings.',
    ],
    recommendedNextStep:
      'Verify workflow activation/publishing requirements for production URLs, confirm the URL path is exact, and align the HTTP method with the sender.',
    inspectionSnippet: {
      label: 'Webhook Listener State Reference',
      content: `Test URL:       /webhook-test/<id>  -> Active while listening in editor\nProduction URL: /webhook/<id>       -> Requires workflow active/published\nMethod Check:   Sender HTTP method must match Webhook node setting`,
    },
  },
];

export interface FaqBulletItem {
  lead?: string;
  text: string;
}

export interface FaqComparisonColumn {
  title: string;
  items: FaqBulletItem[];
}

export type FaqBlock =
  | {
      type: 'paragraph';
      parts: Array<{ text: string; bold?: boolean }>;
    }
  | {
      type: 'list';
      items: FaqBulletItem[];
    }
  | {
      type: 'comparison';
      columns: FaqComparisonColumn[];
    };

export interface FaqItem {
  id: string;
  question: string;
  blocks: FaqBlock[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-format',
    question: 'What files and formats are included in the digital download?',
    blocks: [
      {
        type: 'paragraph',
        parts: [{ text: 'The Complete Toolkit includes eight practical resources:' }],
      },
      {
        type: 'list',
        items: [
          {
            lead: 'Interactive Error Finder',
            text: 'Offline, searchable HTML dashboard.',
          },
          {
            lead: '20 Troubleshooting Guides',
            text: 'Structured diagnostic steps and suggested fixes.',
          },
          {
            lead: '5 Workflow Examples',
            text: 'Importable n8n JSON files.',
          },
          {
            lead: '20 AI Debugging Prompts',
            text: 'Specialized prompts for investigating workflow errors.',
          },
          {
            lead: '3 Technical Cheat Sheets',
            text: 'HTTP requests, expressions and reliability patterns.',
          },
          {
            lead: 'Debugging Handbook',
            text: 'A systematic approach to troubleshooting.',
          },
          {
            lead: 'Production Readiness Checklist',
            text: 'Review workflows before deployment.',
          },
          {
            lead: '5 Client Delivery Templates',
            text: 'Resources for handovers, testing, maintenance and incident documentation.',
          },
        ],
      },
      {
        type: 'paragraph',
        parts: [{ text: 'All resources are delivered digitally.' }],
      },
    ],
  },
  {
    id: 'faq-difference',
    question: 'What is the difference between the Free Starter Kit and the Complete Toolkit?',
    blocks: [
      {
        type: 'comparison',
        columns: [
          {
            title: 'Free Starter Kit — $0',
            items: [
              { text: 'Interactive offline Error Finder with 5 troubleshooting guides' },
              { text: '5 AI debugging prompts' },
              { text: '1 importable Input Validation workflow example' },
              { text: 'Quick-reference guide' },
            ],
          },
          {
            title: 'Complete Toolkit — $47 (one-time payment)',
            items: [
              { text: 'Full Error Finder with 20 troubleshooting guides' },
              { text: '20 specialized AI debugging prompts' },
              { text: '5 importable workflow examples' },
              { text: '3 technical cheat sheets' },
              { text: 'Debugging Handbook' },
              { text: 'Production Readiness Checklist' },
              { text: '5 Client Delivery Templates' },
            ],
          },
        ],
      },
      {
        type: 'paragraph',
        parts: [
          {
            text: 'The Starter Kit helps you explore the debugging process. The Complete Toolkit provides a broader collection of troubleshooting and workflow reliability resources.',
          },
        ],
      },
    ],
  },
  {
    id: 'faq-version',
    question: 'How were the workflow examples tested?',
    blocks: [
      {
        type: 'paragraph',
        parts: [
          { text: 'The five educational workflow examples were executed using sample data in ' },
          { text: 'n8n version 2.49.8', bold: true },
          { text: '.' },
        ],
      },
      {
        type: 'paragraph',
        parts: [{ text: 'The examples cover:' }],
      },
      {
        type: 'list',
        items: [
          { text: 'Input Validation' },
          { text: 'Error Alert' },
          { text: 'API Retry' },
          { text: 'Duplicate Detection' },
          { text: 'API Pagination' },
        ],
      },
      {
        type: 'paragraph',
        parts: [{ text: 'Before using them in production:', bold: true }],
      },
      {
        type: 'list',
        items: [
          { text: 'Configure your own credentials and integrations.' },
          { text: 'Adapt the examples to your workflow requirements.' },
          { text: 'Test them using your actual data in a safe environment.' },
        ],
      },
      {
        type: 'paragraph',
        parts: [
          {
            text: 'Sample execution confirms the demonstrated logic, not compatibility with every third-party integration or production environment.',
          },
        ],
      },
    ],
  },
  {
    id: 'faq-pricing',
    question: 'Is this a one-time payment or a recurring subscription?',
    blocks: [
      {
        type: 'paragraph',
        parts: [
          { text: 'The Complete Toolkit is a ' },
          { text: '$47 USD one-time payment', bold: true },
          { text: ' for a digital download.' },
        ],
      },
      {
        type: 'paragraph',
        parts: [
          { text: 'There is ' },
          { text: 'no recurring subscription', bold: true },
          { text: ' or ongoing fee.' },
        ],
      },
    ],
  },
  {
    id: 'faq-clients',
    question: 'Can freelancers and agencies use the Client Delivery Toolkit on client projects?',
    blocks: [
      {
        type: 'paragraph',
        parts: [
          { text: 'Yes.', bold: true },
          {
            text: ' The five templates in the Client Delivery Toolkit are designed for freelancers and agencies working on client automation projects.',
          },
        ],
      },
      {
        type: 'paragraph',
        parts: [{ text: 'The templates support:' }],
      },
      {
        type: 'list',
        items: [
          {
            lead: 'Client handover',
            text: 'Structured documentation and workflow summaries.',
          },
          {
            lead: 'Testing',
            text: 'Verification notes before workflow delivery.',
          },
          {
            lead: 'Maintenance',
            text: 'Ongoing operational review and tracking.',
          },
          {
            lead: 'Incident documentation',
            text: 'Clear records when troubleshooting workflow issues.',
          },
        ],
      },
    ],
  },
];
