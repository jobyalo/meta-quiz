// Meta Certification Quiz: WhatsApp Business Platform Technical Implementation
// Aligned with the Meta Blueprint study guide, December 2026 version (Q4 2026).

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswers: string[]; // support multiple correct answers for multiple select
  topics: string[];
}

export const baseQuestions: Question[] = [
  // ---------- Platform overview & technical planning ----------
  {
    id: 1,
    question: "Which statement best describes how messages are sent on the WhatsApp Business Platform today?",
    options: [
      "All messages are sent through the Cloud API, hosted by Meta",
      "Businesses must host the On-Premises API on their own servers",
      "Messages are sent through the WhatsApp Business app only",
      "Enterprises choose between Cloud API and On-Premises API for new features"
    ],
    correctAnswers: ["All messages are sent through the Cloud API, hosted by Meta"],
    topics: ["Platform Overview"]
  },
  {
    id: 2,
    question: "To use the WhatsApp Business Platform, which two things must a business do? (Choose two.)",
    options: [
      "Follow all legal policies",
      "Apply for business verification",
      "Obtain an official business account (verified badge)",
      "Create a Facebook Shop"
    ],
    correctAnswers: ["Follow all legal policies", "Apply for business verification"],
    topics: ["Platform Overview"]
  },
  {
    id: 3,
    question: "Which of the following is a responsibility of the CLIENT team rather than the partner technical team?",
    options: [
      "Define entry points, such as ads that click to WhatsApp or product packaging",
      "Set up webhooks and process webhook messages",
      "Integrate the WhatsApp Manager onboarding flow on the website",
      "Integrate with the Business Management API"
    ],
    correctAnswers: ["Define entry points, such as ads that click to WhatsApp or product packaging"],
    topics: ["Platform Overview"]
  },
  {
    id: 4,
    question: "Which capability lets businesses deploy AI-powered assistants that answer common questions, process transactions and hand off conversations to human agents?",
    options: ["Meta Business Agent", "WhatsApp Flows", "Direct Send API", "Automatic events"],
    correctAnswers: ["Meta Business Agent"],
    topics: ["Platform Overview"]
  },
  {
    id: 5,
    question: "A business owner receives a high volume of customer inquiries, but they also want to connect personally with customers for other types of less common personal requests. What would you recommend?",
    options: [
      "Offer a mix of agent and chatbot support",
      "Offer agent-only support",
      "Offer automated chatbot support"
    ],
    correctAnswers: ["Offer a mix of agent and chatbot support"],
    topics: ["Platform Overview"]
  },
  {
    id: 6,
    question: "In the 'Build the integration' milestone, which of these steps are listed? (Choose two.)",
    options: [
      "Register the phone number",
      "Attach the payment method to the WhatsApp Business account",
      "Request a verified badge",
      "Migrate to the On-Premises API"
    ],
    correctAnswers: ["Register the phone number", "Attach the payment method to the WhatsApp Business account"],
    topics: ["Platform Overview"]
  },

  // ---------- Meta Business Suite ----------
  {
    id: 7,
    question: "If you work for an organization that already uses Meta Business Suite but you don't have access, what should you do?",
    options: [
      "Get someone with admin access to invite you to join",
      "Create an additional account on Meta Business Suite",
      "Ask someone with admin access for the password"
    ],
    correctAnswers: ["Get someone with admin access to invite you to join"],
    topics: ["Meta Business Suite"]
  },
  {
    id: 8,
    question: "A client owns their own campaigns and billing for their account. In Meta Business Suite, how should you gain access to their assets?",
    options: [
      "Add their ad account",
      "Request access to their ad account",
      "Create a new ad account for them"
    ],
    correctAnswers: ["Request access to their ad account"],
    topics: ["Meta Business Suite"]
  },
  {
    id: 9,
    question: "What do you need to share to add a new media agency to an existing Meta Business Suite account?",
    options: ["Your business ID", "Your app secret", "Your system user access token", "Your WhatsApp Business account ID"],
    correctAnswers: ["Your business ID"],
    topics: ["Meta Business Suite"]
  },
  {
    id: 10,
    question: "Why should the use of an admin system user be limited to creating other system users?",
    options: [
      "It can create new users and access all assets belonging to the business",
      "Its tokens expire every 24 hours",
      "It cannot be assigned to apps",
      "It can only view information, not change it"
    ],
    correctAnswers: ["It can create new users and access all assets belonging to the business"],
    topics: ["Meta Business Suite"]
  },
  {
    id: 11,
    question: "Which Meta Business Suite role lets a person edit business credit card information, invoices and payment methods?",
    options: ["Finance editor", "Finance analyst", "Employee", "Developer"],
    correctAnswers: ["Finance editor"],
    topics: ["Meta Business Suite", "Payments"]
  },
  {
    id: 12,
    question: "A business sets up a payment method for a WhatsApp Business account, but the call fails with a permission issue. What should you check first?",
    options: [
      "That the system user access token used for billing has the finance editor role",
      "That the phone number has a verified badge",
      "That the webhook is subscribed to account_update",
      "That the template category is utility"
    ],
    correctAnswers: ["That the system user access token used for billing has the finance editor role"],
    topics: ["Payments", "Error Codes & Support"]
  },
  {
    id: 13,
    question: "When an admin turns on two-factor authentication for a business portfolio, which options can they choose for who it applies to? (Choose two.)",
    options: ["Admins only", "Everyone", "Developers only", "System users only"],
    correctAnswers: ["Admins only", "Everyone"],
    topics: ["Meta Business Suite"]
  },
  {
    id: 14,
    question: "Which two partner access levels can you assign in Meta Business Suite? (Choose two.)",
    options: [
      "Sharing (assets with)",
      "Requesting (assets from)",
      "Owning (assets for)",
      "Delegating (assets to)"
    ],
    correctAnswers: ["Sharing (assets with)", "Requesting (assets from)"],
    topics: ["Meta Business Suite"]
  },

  // ---------- Set up an app & App Review ----------
  {
    id: 15,
    question: "What is the correct order of steps when setting up an app?",
    options: [
      "Create a developer account, add apps to your business portfolio and then configure an app",
      "Add apps to your business portfolio, create a developer account and then configure an app",
      "Create a developer account, configure an app and then add apps to your business portfolio"
    ],
    correctAnswers: ["Create a developer account, configure an app and then add apps to your business portfolio"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 16,
    question: "When creating an app in the App Dashboard to use the WhatsApp Business Platform, which app type should you choose?",
    options: ["Business", "Consumer", "Gaming", "None"],
    correctAnswers: ["Business"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 17,
    question: "A QA engineer needs to validate the integration with test phone numbers before launch, without access to production data or settings. Which app role fits?",
    options: ["Tester", "Developer", "Analytics", "Admin"],
    correctAnswers: ["Tester"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 18,
    question: "Which app role can view insights and usage data but cannot access APIs or test endpoints?",
    options: ["Analytics", "Tester", "Developer", "Admin"],
    correctAnswers: ["Analytics"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 19,
    question: "When is your app ready to submit for review?",
    options: [
      "As soon as you start building your app",
      "After you request only the permissions you need",
      "Once you have pictures of your app UI",
      "Before you do business verification"
    ],
    correctAnswers: ["After you request only the permissions you need"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 20,
    question: "When is App Review required?",
    options: [
      "When a partner wants to act on behalf of clients whose data they would otherwise not have access to",
      "Every time a new message template is created",
      "Before sending the first test message",
      "Only when changing the app name"
    ],
    correctAnswers: ["When a partner wants to act on behalf of clients whose data they would otherwise not have access to"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 21,
    question: "Which are recommended practices for App Review screen recordings? (Choose two.)",
    options: [
      "Use English as the app UI language",
      "Provide captions and tooltips",
      "Upload static screenshots instead of video",
      "Reuse the same usage description for every permission"
    ],
    correctAnswers: ["Use English as the app UI language", "Provide captions and tooltips"],
    topics: ["App Setup & App Review"]
  },
  {
    id: 22,
    question: "Which two permissions should a partner request advanced access to in App Review to message on behalf of clients? (Choose two.)",
    options: [
      "whatsapp_business_management",
      "whatsapp_business_messaging",
      "pages_manage_posts",
      "instagram_basic"
    ],
    correctAnswers: ["whatsapp_business_management", "whatsapp_business_messaging"],
    topics: ["App Setup & App Review"]
  },

  // ---------- Onboarding & migration ----------
  {
    id: 23,
    question: "Which onboarding method must NEW integrations use to set up businesses on the WhatsApp Business Platform?",
    options: [
      "WhatsApp Manager onboarding flow",
      "Legacy embedded signup",
      "On-Premises API registration",
      "Manual phone number upload in Ads Manager"
    ],
    correctAnswers: ["WhatsApp Manager onboarding flow"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 24,
    question: "When a business finishes the WhatsApp Manager onboarding flow, what property in the authResponse object do you exchange for an access token?",
    options: ["code", "userID", "expiresIn", "status"],
    correctAnswers: ["code"],
    topics: ["Onboarding & Migration", "Access Tokens"]
  },
  {
    id: 25,
    question: "Which two steps are required (not optional) when integrating the WhatsApp Manager onboarding flow? (Choose two.)",
    options: [
      "Load the Facebook SDK for JavaScript",
      "Create a Facebook Login for Business configuration",
      "Get session logging",
      "Bypass phone number selection"
    ],
    correctAnswers: ["Load the Facebook SDK for JavaScript", "Create a Facebook Login for Business configuration"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 26,
    question: "What is the main benefit of using the WhatsApp Manager onboarding flow compared to legacy programmatic migration?",
    options: [
      "It can use custom API calls",
      "It can only be initiated by the partner, not the customer",
      "It involves manual generation of all required assets",
      "It automatically grants ownership of all necessary assets"
    ],
    correctAnswers: ["It automatically grants ownership of all necessary assets"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 27,
    question: "What should your client do FIRST before migrating a phone number during onboarding?",
    options: [
      "Turn off two-step verification on the number",
      "Delete all message templates",
      "Share the partner's credit line",
      "Subscribe to webhooks"
    ],
    correctAnswers: ["Turn off two-step verification on the number"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 28,
    question: "Which of the following does a migrated phone number retain? (Choose two.)",
    options: ["Its display name", "Its quality rating", "Its webhook subscriptions to the old app", "Its old access tokens"],
    correctAnswers: ["Its display name", "Its quality rating"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 29,
    question: "A client wants to add a second partner to their existing WhatsApp number while keeping the current one. What is needed?",
    options: [
      "Nothing needs to move: multi-partner access lets one number support multiple partners with independent tokens, webhooks and billing",
      "A full phone number migration to the new partner",
      "A new phone number for the second partner",
      "Consolidating both partners into one WhatsApp Business account"
    ],
    correctAnswers: ["Nothing needs to move: multi-partner access lets one number support multiple partners with independent tokens, webhooks and billing"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 30,
    question: "Which migration path moves message templates between accounts without moving phone numbers?",
    options: ["Template-only", "Onboarding-based", "Programmatic", "Display-name migration"],
    correctAnswers: ["Template-only"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 31,
    question: "When should you use programmatic migration instead of onboarding-based migration?",
    options: [
      "When you will create and own the destination WhatsApp Business account and then share it with the client",
      "When the client wants to start the migration themselves",
      "When you want fewer API calls",
      "When you only need to move templates"
    ],
    correctAnswers: ["When you will create and own the destination WhatsApp Business account and then share it with the client"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 32,
    question: "Which situations still require a phone number migration under multi-partner access? (Choose two.)",
    options: [
      "Changing service providers entirely",
      "Consolidating WhatsApp Business accounts",
      "Adding a second partner integration to the same number",
      "Creating a new marketing template"
    ],
    correctAnswers: ["Changing service providers entirely", "Consolidating WhatsApp Business accounts"],
    topics: ["Onboarding & Migration"]
  },
  {
    id: 33,
    question: "What step is required to authenticate your phone number during onboarding?",
    options: ["QR scan", "Meta review", "Voice or SMS verification", "OAuth login"],
    correctAnswers: ["Voice or SMS verification"],
    topics: ["Onboarding & Migration"]
  },

  // ---------- Usernames & business-scoped user ID ----------
  {
    id: 34,
    question: "A customer with a WhatsApp username messages a business for the first time. What does the business receive instead of the phone number?",
    options: [
      "A business-scoped user ID (BSUID)",
      "The customer's username only",
      "The customer's email address",
      "A hashed phone number"
    ],
    correctAnswers: ["A business-scoped user ID (BSUID)"],
    topics: ["Usernames & BSUID"]
  },
  {
    id: 35,
    question: "In message and status webhook payloads, which field carries the customer's business-scoped user ID?",
    options: ["user_id", "wa_id", "from_phone", "bsuid_hash"],
    correctAnswers: ["user_id"],
    topics: ["Usernames & BSUID", "Webhooks"]
  },
  {
    id: 36,
    question: "A customer changes their username and later their phone number. What happens to their business-scoped user ID for a given business?",
    options: [
      "It stays the same",
      "It changes with the username",
      "It changes with the phone number",
      "It expires after 24 hours"
    ],
    correctAnswers: ["It stays the same"],
    topics: ["Usernames & BSUID"]
  },
  {
    id: 37,
    question: "Which changes should a partner make to support usernames? (Choose two.)",
    options: [
      "Store the business-scoped user ID as the primary customer identifier",
      "Handle an empty phone number field in incoming messages",
      "Reject messages that don't contain a phone number",
      "Ask every customer for their phone number before replying"
    ],
    correctAnswers: ["Store the business-scoped user ID as the primary customer identifier", "Handle an empty phone number field in incoming messages"],
    topics: ["Usernames & BSUID"]
  },
  {
    id: 38,
    question: "A customer without a visible phone number messages the business. How does the business reply?",
    options: [
      "Address the reply to the customer's business-scoped user ID",
      "It cannot reply until the customer shares a phone number",
      "Reply to the username with an @ prefix in the to field",
      "Send a template to the WhatsApp Business account ID"
    ],
    correctAnswers: ["Address the reply to the customer's business-scoped user ID"],
    topics: ["Usernames & BSUID"]
  },
  {
    id: 39,
    question: "Which are requirements for a business to claim a WhatsApp Business username? (Choose two.)",
    options: [
      "The username must be unique across WhatsApp",
      "The phone number must be registered and verified",
      "The business must have an official business account badge",
      "The business must run ads that click to WhatsApp"
    ],
    correctAnswers: ["The username must be unique across WhatsApp", "The phone number must be registered and verified"],
    topics: ["Usernames & BSUID"]
  },

  // ---------- Webhooks ----------
  {
    id: 40,
    question: "What is the primary function of webhooks in the context of the WhatsApp Business Platform?",
    options: [
      "To automatically respond to incoming messages",
      "To send HTTP notifications when specific events occur",
      "To encrypt messages sent via WhatsApp",
      "To store messages for data analysis"
    ],
    correctAnswers: ["To send HTTP notifications when specific events occur"],
    topics: ["Webhooks"]
  },
  {
    id: 41,
    question: "Which webhook events are available for the WhatsApp Business Platform? (Choose two.)",
    options: [
      "Only incoming message status webhooks",
      "Only outgoing message status webhooks: sent, delivered and read",
      "Both incoming message and outgoing message status webhooks",
      "Account update webhooks"
    ],
    correctAnswers: ["Both incoming message and outgoing message status webhooks", "Account update webhooks"],
    topics: ["Webhooks"]
  },
  {
    id: 42,
    question: "How do you subscribe your app to webhooks on a client's WhatsApp Business account?",
    options: [
      "POST /<WHATSAPP_BUSINESS_ACCOUNT_ID>/subscribed_apps",
      "POST /<PHONE_NUMBER_ID>/messages",
      "GET /oauth/access_token",
      "POST /<BUSINESS_ID>/extendedcredits"
    ],
    correctAnswers: ["POST /<WHATSAPP_BUSINESS_ACCOUNT_ID>/subscribed_apps"],
    topics: ["Webhooks"]
  },
  {
    id: 43,
    question: "Under the current account model, at what level are webhook subscriptions scoped?",
    options: [
      "The integration, identified by your business-scoped user ID",
      "The entire business portfolio",
      "Each individual phone number",
      "Each message template"
    ],
    correctAnswers: ["The integration, identified by your business-scoped user ID"],
    topics: ["Webhooks", "Usernames & BSUID"]
  },
  {
    id: 44,
    question: "Which are requirements for a webhook endpoint? (Choose two.)",
    options: [
      "Handle both verification requests and event notifications",
      "Use a valid TLS/SSL certificate (self-signed certificates aren't supported)",
      "Accept plain HTTP to reduce latency",
      "Be hosted on Meta's infrastructure"
    ],
    correctAnswers: ["Handle both verification requests and event notifications", "Use a valid TLS/SSL certificate (self-signed certificates aren't supported)"],
    topics: ["Webhooks"]
  },
  {
    id: 45,
    question: "As part of a WhatsApp Business Platform integration, which two are best practices for your webhook server? (Choose two.)",
    options: [
      "Respond with 200 OK quickly and process the payload asynchronously",
      "Design the endpoint to handle at least 2-3x your outbound message volume",
      "Finish all processing before sending 200 OK",
      "Start developing only after App Review has passed"
    ],
    correctAnswers: ["Respond with 200 OK quickly and process the payload asynchronously", "Design the endpoint to handle at least 2-3x your outbound message volume"],
    topics: ["Webhooks"]
  },
  {
    id: 46,
    question: "A client's phone number sends 1,000 messages per second during a holiday campaign and expects a 40% response rate. Counting sent, delivered and read statuses plus incoming replies, how many webhooks per second should the server be ready to process?",
    options: ["3,400", "3,300", "400", "4,400"],
    correctAnswers: ["3,400"],
    topics: ["Webhooks"]
  },
  {
    id: 47,
    question: "A partner subscribed a webhook to the 'messages' and 'message_template_status_update' fields. Which two notifications will it receive? (Choose two.)",
    options: [
      "When the business receives messages",
      "When a template's status changes to approved",
      "When a template's quality rating is changed",
      "When a phone number's display name is approved"
    ],
    correctAnswers: ["When the business receives messages", "When a template's status changes to approved"],
    topics: ["Webhooks"]
  },
  {
    id: 48,
    question: "Which webhook field notifies you when the maximum number of business phone numbers or the messaging limit changes?",
    options: ["business_capability_update", "account_update", "phone_number_quality_update", "account_alerts"],
    correctAnswers: ["business_capability_update"],
    topics: ["Webhooks"]
  },
  {
    id: 49,
    question: "Which webhook field tells you a template was moved from one category to another, including the previous and new category?",
    options: ["template_category_update", "message_template_status_update", "message_template_components_update", "account_review_update"],
    correctAnswers: ["template_category_update"],
    topics: ["Webhooks", "Message Templates"]
  },
  {
    id: 50,
    question: "Which webhook field notifies you when the two-step verification code is disabled or updated?",
    options: ["security", "account_update", "account_alerts", "phone_number_name_update"],
    correctAnswers: ["security"],
    topics: ["Webhooks"]
  },
  {
    id: 51,
    question: "Which webhook field notifies you when the name associated with a phone number is approved or rejected?",
    options: ["phone_number_name_update", "phone_number_quality_update", "account_review_update", "business_capability_update"],
    correctAnswers: ["phone_number_name_update"],
    topics: ["Webhooks"]
  },
  {
    id: 52,
    question: "Which webhook field covers policy violations and bans on a WhatsApp Business account?",
    options: ["account_update", "account_alerts", "security", "message_template_quality_update"],
    correctAnswers: ["account_update"],
    topics: ["Webhooks"]
  },
  {
    id: 53,
    question: "What are two recommended security measures to secure a webhook server? (Choose two.)",
    options: [
      "Validate the signature of the webhook request using your App Secret",
      "Periodically get the IP addresses of Meta's servers and update your firewall",
      "Validate the WhatsApp Business account ID inside the payload",
      "Reject any request older than 10 seconds"
    ],
    correctAnswers: ["Validate the signature of the webhook request using your App Secret", "Periodically get the IP addresses of Meta's servers and update your firewall"],
    topics: ["Webhooks"]
  },
  {
    id: 54,
    question: "What format is used for Cloud API webhook payloads?",
    options: ["XML", "JSON", "CSV", "YAML"],
    correctAnswers: ["JSON"],
    topics: ["Webhooks"]
  },

  // ---------- Payments ----------
  {
    id: 55,
    question: "You are a partner who onboarded a client through WhatsApp Manager. You want to configure billing for your client's WhatsApp Business account. Which step do you take first?",
    options: [
      "Retrieve the credit line ID for your business",
      "Attach your credit line to the client's WhatsApp Business account",
      "Verify that your credit line was shared with the client's business",
      "Revoke the credit sharing record"
    ],
    correctAnswers: ["Retrieve the credit line ID for your business"],
    topics: ["Payments"]
  },
  {
    id: 56,
    question: "Which endpoint attaches a partner's credit line to a client's WhatsApp Business account?",
    options: [
      "POST /{extended-credit-id}/whatsapp_credit_sharing_and_attach",
      "GET /{business-id}/extendedcredits",
      "POST /{waba-id}/subscribed_apps",
      "GET /{waba-id}?fields=primary_funding_id"
    ],
    correctAnswers: ["POST /{extended-credit-id}/whatsapp_credit_sharing_and_attach"],
    topics: ["Payments"]
  },
  {
    id: 57,
    question: "A partner revokes a line of credit it shared with a client. What is affected?",
    options: [
      "Every WhatsApp Business account that belongs to the client and is shared with the partner",
      "Only the phone number used most recently",
      "Only templates created in the last 30 days",
      "Nothing until the next invoice"
    ],
    correctAnswers: ["Every WhatsApp Business account that belongs to the client and is shared with the partner"],
    topics: ["Payments"]
  },
  {
    id: 58,
    question: "How do clients of a tech provider pay for API usage?",
    options: [
      "They add their own payment method and pay Meta directly",
      "They use the tech provider's line of credit",
      "They pay through the Conversions API",
      "API usage is free for tech provider clients"
    ],
    correctAnswers: ["They add their own payment method and pay Meta directly"],
    topics: ["Payments"]
  },
  {
    id: 59,
    question: "A client works with two partners on the same phone number. How is billing tracked?",
    options: [
      "Per integration, using each integration's business-scoped user ID, so each has its own paid messaging account",
      "On a single invoice for the phone number, paid by whichever partner onboarded first",
      "Always through the client's credit card",
      "Split 50/50 between the partners"
    ],
    correctAnswers: ["Per integration, using each integration's business-scoped user ID, so each has its own paid messaging account"],
    topics: ["Payments", "Usernames & BSUID"]
  },

  // ---------- Access tokens & permissions ----------
  {
    id: 60,
    question: "How must the onboarding code be exchanged for a business integration system user access token?",
    options: [
      "With a server-to-server call to GET /oauth/access_token using client_id, client_secret and code",
      "In the browser with the Facebook SDK, passing the app secret",
      "By pasting the code in the App Dashboard",
      "By calling POST /<PHONE_NUMBER_ID>/register"
    ],
    correctAnswers: ["With a server-to-server call to GET /oauth/access_token using client_id, client_secret and code"],
    topics: ["Access Tokens"]
  },
  {
    id: 61,
    question: "Where must you NEVER include your app secret?",
    options: [
      "In client-side code or binaries that could be decompiled",
      "In a server-side environment variable",
      "In the server-to-server token exchange",
      "In a secrets manager"
    ],
    correctAnswers: ["In client-side code or binaries that could be decompiled"],
    topics: ["Access Tokens"]
  },
  {
    id: 62,
    question: "Which type of system user token is recommended when you want to limit the risk of leaked access tokens?",
    options: ["Expiring token, valid for 60 days", "Non-expiring token", "User access token valid for 1 hour", "App token"],
    correctAnswers: ["Expiring token, valid for 60 days"],
    topics: ["Access Tokens"]
  },
  {
    id: 63,
    question: "Which token type should a partner use to share its line of credit with a newly onboarded client?",
    options: [
      "System user access token",
      "Business integration system user access token",
      "Page access token",
      "Client token"
    ],
    correctAnswers: ["System user access token"],
    topics: ["Access Tokens", "Payments"]
  },
  {
    id: 64,
    question: "What is the purpose of the whatsapp_business_management permission?",
    options: [
      "To set up the session logging option for your onboarding flow script",
      "To subscribe to the needed webhooks at an app level",
      "To do everything related to a WhatsApp Business account"
    ],
    correctAnswers: ["To do everything related to a WhatsApp Business account"],
    topics: ["Access Tokens"]
  },
  {
    id: 65,
    question: "When may the business_management permission be required?",
    options: [
      "When your tool manages business assets or claims ad accounts in your business portfolio",
      "To send any template message",
      "To receive webhooks",
      "To register a phone number"
    ],
    correctAnswers: ["When your tool manages business assets or claims ad accounts in your business portfolio"],
    topics: ["Access Tokens"]
  },
  {
    id: 66,
    question: "What is the Business Management API rate limit?",
    options: [
      "5,000 calls per hour, per app, per active WhatsApp Business account",
      "1,000 calls per day, per business portfolio",
      "200 calls per hour, per user",
      "80 calls per second, per phone number"
    ],
    correctAnswers: ["5,000 calls per hour, per app, per active WhatsApp Business account"],
    topics: ["Access Tokens"]
  },
  {
    id: 67,
    question: "After receiving the access token, how do you identify the WhatsApp Business account that was shared with you?",
    options: ["Call the debug_token endpoint", "Call the subscribed_apps endpoint", "Read it from the authResponse userID", "Check the webhook payload"],
    correctAnswers: ["Call the debug_token endpoint"],
    topics: ["Access Tokens", "Onboarding & Migration"]
  },
  {
    id: 68,
    question: "How can you send a test message after onboarding if the WhatsApp Business account has no payment method yet?",
    options: [
      "Have someone message the number first to open a customer service window, then reply via the API",
      "Send a marketing template to yourself",
      "Use the Direct Send API",
      "It isn't possible until a payment method is attached"
    ],
    correctAnswers: ["Have someone message the number first to open a customer service window, then reply via the API"],
    topics: ["Onboarding & Migration", "Pricing & Messaging Limits"]
  },
  {
    id: 69,
    question: "What permission is required to manage WhatsApp Business account templates via API?",
    options: ["business_management", "whatsapp_business_management", "template_editor", "meta_editor"],
    correctAnswers: ["whatsapp_business_management"],
    topics: ["Access Tokens", "Message Templates"]
  },

  // ---------- Conversions API & ads that click to WhatsApp ----------
  {
    id: 70,
    question: "Which parameters are required to send WhatsApp messaging events through the Conversions API? (Choose two.)",
    options: ["page_id", "ctwa_clid", "template_id", "phone_number_id"],
    correctAnswers: ["page_id", "ctwa_clid"],
    topics: ["Conversions API & CTWA Ads"]
  },
  {
    id: 71,
    question: "Where do you find the click to WhatsApp click ID (ctwa_clid)?",
    options: [
      "In the referral object of the messages webhook",
      "In the template status webhook",
      "In Ads Manager reports only",
      "In the authResponse object"
    ],
    correctAnswers: ["In the referral object of the messages webhook"],
    topics: ["Conversions API & CTWA Ads", "Webhooks"]
  },
  {
    id: 72,
    question: "How many applications can be linked to a dataset in Events Manager?",
    options: ["Only one", "Up to 5", "Up to 10", "Unlimited"],
    correctAnswers: ["Only one"],
    topics: ["Conversions API & CTWA Ads"]
  },
  {
    id: 73,
    question: "Where can ads that click to WhatsApp be placed? (Choose two.)",
    options: ["Facebook and Instagram Feed", "Stories and Facebook Marketplace", "WhatsApp Status of the user's contacts", "Google search results"],
    correctAnswers: ["Facebook and Instagram Feed", "Stories and Facebook Marketplace"],
    topics: ["Conversions API & CTWA Ads"]
  },
  {
    id: 74,
    question: "Which action is mandatory before launching ads that click to WhatsApp?",
    options: [
      "Add 5 phone numbers to your WhatsApp Business account",
      "Link a Facebook Page to a WhatsApp Business number",
      "Request advanced access to the Graph API",
      "Set up Facebook Pay"
    ],
    correctAnswers: ["Link a Facebook Page to a WhatsApp Business number"],
    topics: ["Conversions API & CTWA Ads"]
  },
  {
    id: 75,
    question: "What is a recommended first step to help a client get started with the Conversions API?",
    options: [
      "Set up a cross-organizational taskforce with marketing, engineering and legal",
      "Create a new WhatsApp Business account",
      "Turn off two-step verification",
      "Submit a utility template"
    ],
    correctAnswers: ["Set up a cross-organizational taskforce with marketing, engineering and legal"],
    topics: ["Conversions API & CTWA Ads"]
  },
  {
    id: 76,
    question: "A medical clinic wants to promote, on Facebook, a new way to book appointments inside a WhatsApp conversation through a form that collects the patient's name, phone number and time. Which two features should the partner integrate? (Choose two.)",
    options: ["Ads that click to WhatsApp", "WhatsApp Flows", "Conversions API", "Conversation analytics"],
    correctAnswers: ["Ads that click to WhatsApp", "WhatsApp Flows"],
    topics: ["Flows", "Conversions API & CTWA Ads"]
  },
  {
    id: 77,
    question: "What are likely causes of a missing ads-that-click-to-WhatsApp referral in the webhook payload? (Choose two.)",
    options: ["The user came from Instagram Web", "The ad is misconfigured", "Wrong access token", "Template TTL expired"],
    correctAnswers: ["The user came from Instagram Web", "The ad is misconfigured"],
    topics: ["Conversions API & CTWA Ads", "Webhooks"]
  },

  // ---------- Pricing & messaging limits ----------
  {
    id: 78,
    question: "A customer service team wants to message a customer who sent a message to the business within the last 24 hours. Which type of message can the business send?",
    options: ["Only free-form messages", "Only template messages", "Both free-form and template messages", "No messages can be sent"],
    correctAnswers: ["Both free-form and template messages"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 79,
    question: "A customer starts a conversation by clicking an ad that clicks to WhatsApp. How long is the free messaging window?",
    options: ["72 hours", "24 hours", "48 hours", "7 days"],
    correctAnswers: ["72 hours"],
    topics: ["Pricing & Messaging Limits", "Conversions API & CTWA Ads"]
  },
  {
    id: 80,
    question: "How are template messages billed?",
    options: ["Per message sent", "Per 24-hour conversation", "Per phone number per month", "They are free"],
    correctAnswers: ["Per message sent"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 81,
    question: "A business sends a utility template inside an open 24-hour customer service window. Is it charged?",
    options: ["Yes, utility templates sent inside the window are charged", "No, everything inside the window is free", "Only if it has buttons", "Only after 1,000 utility templates"],
    correctAnswers: ["Yes, utility templates sent inside the window are charged"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 82,
    question: "What is the free tier for service messages?",
    options: [
      "1,000 messages per month per business phone number; charging starts at the 1,001st delivered message",
      "250 messages per day per business portfolio",
      "Unlimited inside the 24-hour window",
      "1,000 conversations per month per WhatsApp Business account"
    ],
    correctAnswers: ["1,000 messages per month per business phone number; charging starts at the 1,001st delivered message"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 83,
    question: "What does the Direct Send API allow?",
    options: [
      "Sending utility and authentication messages without pre-approved templates; the platform converts them automatically",
      "Sending marketing messages without opt-in",
      "Sending free-form messages outside the customer service window for free",
      "Bypassing messaging limits"
    ],
    correctAnswers: ["Sending utility and authentication messages without pre-approved templates; the platform converts them automatically"],
    topics: ["Pricing & Messaging Limits", "Message Templates"]
  },
  {
    id: 84,
    question: "At what level are messaging limits set?",
    options: [
      "The business portfolio, shared across all its phone numbers",
      "Each phone number independently",
      "Each message template",
      "Each app"
    ],
    correctAnswers: ["The business portfolio, shared across all its phone numbers"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 85,
    question: "How many business-initiated conversations can a new business portfolio open in a 24-hour moving period?",
    options: ["250", "100", "1,000", "Unlimited"],
    correctAnswers: ["250"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 86,
    question: "How can a business portfolio go from the 250 limit to 1,000? (Choose two.)",
    options: [
      "Complete business verification",
      "Open 1,000 unique conversations in 30 consecutive days with a high-quality rating",
      "Register more phone numbers",
      "Open a Direct Support ticket"
    ],
    correctAnswers: ["Complete business verification", "Open 1,000 unique conversations in 30 consecutive days with a high-quality rating"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 87,
    question: "What is the correct sequence of messaging limit tiers?",
    options: [
      "250 → 1,000 → 2,000 → 10,000 → 100,000 → Unlimited",
      "250 → 1,000 → 10,000 → 100,000 → Unlimited",
      "100 → 250 → 1,000 → 10,000 → Unlimited",
      "1,000 → 10,000 → 100,000 → Unlimited"
    ],
    correctAnswers: ["250 → 1,000 → 2,000 → 10,000 → 100,000 → Unlimited"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 88,
    question: "A client's phone number quality drops. What happens to the messaging limit under the current rules?",
    options: [
      "Nothing: phone number quality is tracked for monitoring only and no longer triggers limit reductions",
      "The number is flagged and the limit drops one tier",
      "The number is disconnected",
      "The limit resets to 250"
    ],
    correctAnswers: ["Nothing: phone number quality is tracked for monitoring only and no longer triggers limit reductions"],
    topics: ["Pricing & Messaging Limits", "Quality"]
  },
  {
    id: 89,
    question: "What is the initial limit of registered business phone numbers for a business portfolio?",
    options: ["2", "5", "10", "20"],
    correctAnswers: ["2"],
    topics: ["Pricing & Messaging Limits"]
  },
  {
    id: 90,
    question: "A verified enterprise client needs more than 20 registered phone numbers. What should you do?",
    options: [
      "Open a Direct Support ticket under WABiz: Account & WABA > Increase phone number limits",
      "Create a second WhatsApp Business account in the same portfolio",
      "Wait for automatic scaling",
      "Submit the app for App Review again"
    ],
    correctAnswers: ["Open a Direct Support ticket under WABiz: Account & WABA > Increase phone number limits"],
    topics: ["Pricing & Messaging Limits", "Error Codes & Support"]
  },

  // ---------- Opt-in & policies ----------
  {
    id: 91,
    question: "Which are acceptable opt-in channels? (Choose two.)",
    options: ["SMS reply with opt-in", "User agrees via website form", "Cold call via WhatsApp", "Auto-enroll existing CRM users"],
    correctAnswers: ["SMS reply with opt-in", "User agrees via website form"],
    topics: ["Opt-in & Policies"]
  },
  {
    id: 92,
    question: "A business uses a chatbot to answer inside the customer service window. What must it also provide?",
    options: ["A clear method for escalating to a live agent", "A marketing opt-out button on every reply", "A Flow for every answer", "A verified badge"],
    correctAnswers: ["A clear method for escalating to a live agent"],
    topics: ["Opt-in & Policies"]
  },
  {
    id: 93,
    question: "Which practice ensures compliance with WhatsApp user protection policies?",
    options: [
      "Avoid sending broadcast messages without opt-in",
      "Store user messages indefinitely",
      "Forward PII to CRM partners",
      "Send marketing templates only during work hours"
    ],
    correctAnswers: ["Avoid sending broadcast messages without opt-in"],
    topics: ["Opt-in & Policies"]
  },
  {
    id: 94,
    question: "A bank wants an automated account opening on WhatsApp that collects name, address, passport number and salary range, but its security team won't share this data with the partner. What is the best path forward?",
    options: [
      "Collect the data with WhatsApp Flows and configure the data channel to the bank's endpoint",
      "Send users a registration link to the bank's website",
      "Get ISO and SOC certification for the partner platform",
      "Advise that this is not possible because Cloud API webhooks go to the partner's endpoint"
    ],
    correctAnswers: ["Collect the data with WhatsApp Flows and configure the data channel to the bank's endpoint"],
    topics: ["Flows"]
  },

  // ---------- Message templates ----------
  {
    id: 95,
    question: "What is the primary purpose of using message templates in WhatsApp?",
    options: [
      "Send free-form messages to any customer at any time",
      "Initiate conversations with customers who have not messaged in the last 24 hours or are new",
      "Respond to customer messages within a 5-minute window",
      "Replace the need for customer service agents"
    ],
    correctAnswers: ["Initiate conversations with customers who have not messaged in the last 24 hours or are new"],
    topics: ["Message Templates"]
  },
  {
    id: 96,
    question: "Which template category fits 'Your order #1234 is confirmed. We will let you know once your package is on its way'?",
    options: ["Utility", "Marketing", "Authentication", "Service"],
    correctAnswers: ["Utility"],
    topics: ["Message Templates"]
  },
  {
    id: 97,
    question: "Which template category fits an abandoned-cart reminder ('You left items in your cart! Check out now')?",
    options: ["Marketing", "Utility", "Authentication", "Service"],
    correctAnswers: ["Marketing"],
    topics: ["Message Templates"]
  },
  {
    id: 98,
    question: "A business creates a template with promotional content but submits it as UTILITY. What is the likely result?",
    options: [
      "It is recategorized as marketing, which changes the rate the business pays",
      "It is approved as utility with a warning",
      "It is silently accepted as utility",
      "The WhatsApp Business account is suspended"
    ],
    correctAnswers: ["It is recategorized as marketing, which changes the rate the business pays"],
    topics: ["Message Templates"]
  },
  {
    id: 99,
    question: "Which wording is most likely to get a UTILITY template recategorized as MARKETING?",
    options: ["'Limited time offer: 20% off your next order'", "'Your order 1234 has shipped'", "'Your appointment is tomorrow at 10am'", "'Thank you for opting in'"],
    correctAnswers: ["'Limited time offer: 20% off your next order'"],
    topics: ["Message Templates"]
  },
  {
    id: 100,
    question: "Which are content restrictions for authentication templates? (Choose two.)",
    options: [
      "No URLs, media or emoji in the content or parameters",
      "Parameters are limited to 15 characters",
      "They must include a marketing opt-out button",
      "They must include an image header"
    ],
    correctAnswers: ["No URLs, media or emoji in the content or parameters", "Parameters are limited to 15 characters"],
    topics: ["Message Templates"]
  },
  {
    id: 101,
    question: "Which button must an authentication template configure?",
    options: ["A one-time password button (copy-code or one-tap)", "A quick reply opt-out button", "A phone number button", "A Flow button"],
    correctAnswers: ["A one-time password button (copy-code or one-tap)"],
    topics: ["Message Templates"]
  },
  {
    id: 102,
    question: "How long can template review take?",
    options: ["Up to 24 hours", "Up to 7 days", "Up to 14 business days", "It is instant"],
    correctAnswers: ["Up to 24 hours"],
    topics: ["Message Templates"]
  },
  {
    id: 103,
    question: "Which template statuses still allow the template to be sent to customers? (Choose two.)",
    options: ["Active, quality pending", "Active, low quality", "Paused", "Disabled"],
    correctAnswers: ["Active, quality pending", "Active, low quality"],
    topics: ["Message Templates", "Quality"]
  },
  {
    id: 104,
    question: "How many times does a template need to be paused to reach Disabled status?",
    options: ["3", "1", "2", "5"],
    correctAnswers: ["3"],
    topics: ["Message Templates", "Quality"]
  },
  {
    id: 105,
    question: "Which are common reasons templates are rejected? (Choose two.)",
    options: [
      "Variable parameters are missing, mismatched or not sequential",
      "The template duplicates an existing template",
      "The body includes emoji",
      "The template has no footer"
    ],
    correctAnswers: ["Variable parameters are missing, mismatched or not sequential", "The template duplicates an existing template"],
    topics: ["Message Templates"]
  },
  {
    id: 106,
    question: "Which characters in variable parameters commonly cause template rejection?",
    options: ["#, $ or %", "Commas and periods", "Accented letters", "Line breaks"],
    correctAnswers: ["#, $ or %"],
    topics: ["Message Templates"]
  },
  {
    id: 107,
    question: "Your template was rejected and you believe it complies with policy. What can you do?",
    options: [
      "File an appeal through WhatsApp Manager or the edit template API",
      "Resubmit it immediately with the same name",
      "Open a Conversions API dataset",
      "Nothing; rejections are final"
    ],
    correctAnswers: ["File an appeal through WhatsApp Manager or the edit template API"],
    topics: ["Message Templates"]
  },
  {
    id: 108,
    question: "What is a reason you might not be able to recreate a deleted template with the same name?",
    options: [
      "A deleted template's name cannot be reused for 30 days",
      "The template still exists in cache",
      "You must reverify the template ID",
      "The WhatsApp Business account must be reverified"
    ],
    correctAnswers: ["A deleted template's name cannot be reused for 30 days"],
    topics: ["Message Templates"]
  },
  {
    id: 109,
    question: "What is the purpose of template pacing?",
    options: [
      "Give customers time to provide early feedback on templates",
      "Automatically approve or reject templates based on content",
      "Limit the number of messages a template can ever send",
      "Increase delivery speed for a template"
    ],
    correctAnswers: ["Give customers time to provide early feedback on templates"],
    topics: ["Message Templates", "Quality"]
  },
  {
    id: 110,
    question: "When are utility templates subject to pacing?",
    options: [
      "Only after you have had a utility template paused; then for 7 days",
      "Always, like marketing templates",
      "Never",
      "Only when sent to more than 1,000 users"
    ],
    correctAnswers: ["Only after you have had a utility template paused; then for 7 days"],
    topics: ["Message Templates", "Quality"]
  },
  {
    id: 111,
    question: "A paced template hits the internal guardrails before receiving enough feedback. What happens to the held messages?",
    options: [
      "They are released normally, with the corresponding messages webhooks",
      "They are dropped silently",
      "They are converted to utility",
      "They wait indefinitely"
    ],
    correctAnswers: ["They are released normally, with the corresponding messages webhooks"],
    topics: ["Message Templates", "Quality"]
  },
  {
    id: 112,
    question: "Which component is REQUIRED in every template?",
    options: ["Body", "Header", "Footer", "Buttons"],
    correctAnswers: ["Body"],
    topics: ["Message Templates"]
  },
  {
    id: 113,
    question: "How must media for a template header be uploaded?",
    options: ["With the resumable upload API", "As a public URL in the body", "Through Commerce Manager", "As base64 in the footer"],
    correctAnswers: ["With the resumable upload API"],
    topics: ["Message Templates"]
  },
  {
    id: 114,
    question: "Which button limits per template are correct? (Choose two.)",
    options: ["URL buttons: 2 max", "Phone number buttons: 1 max", "Copy code buttons: 3 max", "Quick reply buttons: 3 max"],
    correctAnswers: ["URL buttons: 2 max", "Phone number buttons: 1 max"],
    topics: ["Message Templates"]
  },
  {
    id: 115,
    question: "What is the maximum total number of buttons in a template?",
    options: ["10", "3", "5", "13"],
    correctAnswers: ["10"],
    topics: ["Message Templates"]
  },
  {
    id: 116,
    question: "A template mixes quick reply and URL buttons and the API returns an 'invalid combination' error. Why?",
    options: [
      "Quick reply buttons and non-quick reply buttons must be organized into two groups",
      "URL buttons can't be used in marketing templates",
      "Quick reply buttons are only allowed in authentication templates",
      "Templates can't have more than 2 buttons"
    ],
    correctAnswers: ["Quick reply buttons and non-quick reply buttons must be organized into two groups"],
    topics: ["Message Templates"]
  },
  {
    id: 117,
    question: "Why add a quick reply opt-out button to marketing templates?",
    options: [
      "Customers can opt out without blocking the business, which can help scale messaging volume",
      "It is required for template approval",
      "It lowers the price per message",
      "It turns the template into utility"
    ],
    correctAnswers: ["Customers can opt out without blocking the business, which can help scale messaging volume"],
    topics: ["Message Templates", "Quality"]
  },
  {
    id: 118,
    question: "Which button type copies a code to the user's clipboard, and what is its character limit?",
    options: ["Copy code, 15 characters", "Quick reply, 20 characters", "One-tap, 25 characters", "URL, 2,000 characters"],
    correctAnswers: ["Copy code, 15 characters"],
    topics: ["Message Templates"]
  },
  {
    id: 119,
    question: "How many product cards can a carousel template show?",
    options: ["Up to 10", "Up to 3", "Up to 5", "Up to 30"],
    correctAnswers: ["Up to 10"],
    topics: ["Message Templates"]
  },
  {
    id: 120,
    question: "Which template shows an expiration date and a running countdown timer for an offer code?",
    options: ["Limited-time offer template", "Carousel template", "Coupon template", "Authentication template"],
    correctAnswers: ["Limited-time offer template"],
    topics: ["Message Templates"]
  },
  {
    id: 121,
    question: "In which messages can WhatsApp Flows be included? (Choose two.)",
    options: ["Marketing and utility templates", "Free-form service messages", "Authentication templates", "Webhook payloads"],
    correctAnswers: ["Marketing and utility templates", "Free-form service messages"],
    topics: ["Flows"]
  },
  {
    id: 122,
    question: "A client sent an authentication template with a TTL of 2 minutes at time T. The user is offline and comes back at T+3 minutes. Which two describe the outcome? (Choose two.)",
    options: [
      "A message sent webhook is received",
      "The message is dropped without a failure webhook",
      "Webhook returns 131026",
      "A message delivered webhook is received"
    ],
    correctAnswers: ["A message sent webhook is received", "The message is dropped without a failure webhook"],
    topics: ["Message Templates"]
  },

  // ---------- Message types & objects ----------
  {
    id: 123,
    question: "Which endpoint is used for every send-message request?",
    options: [
      "POST /<WHATSAPP_BUSINESS_PHONE_NUMBER_ID>/messages",
      "POST /<WHATSAPP_BUSINESS_ACCOUNT_ID>/messages",
      "POST /<WHATSAPP_BUSINESS_ACCOUNT_ID>/message_templates",
      "POST /<APP_ID>/messages"
    ],
    correctAnswers: ["POST /<WHATSAPP_BUSINESS_PHONE_NUMBER_ID>/messages"],
    topics: ["Message Types"]
  },
  {
    id: 124,
    question: "How many predefined replies can interactive reply buttons offer?",
    options: ["Up to 3", "Up to 10", "Up to 5", "Only 1"],
    correctAnswers: ["Up to 3"],
    topics: ["Message Types"]
  },
  {
    id: 125,
    question: "A delivery business needs the customer's address in a structured format. Which message type fits?",
    options: ["Address message", "Location message", "Contacts message", "Interactive location request"],
    correctAnswers: ["Address message"],
    topics: ["Message Types"]
  },
  {
    id: 126,
    question: "Which message type shows a 'Send location' button so the customer can share where they are?",
    options: ["Interactive location request", "Location message", "Address message", "Interactive list"],
    correctAnswers: ["Interactive location request"],
    topics: ["Message Types"]
  },
  {
    id: 127,
    question: "Which message type does NOT require an open 24-hour customer service window?",
    options: ["Template message", "Text message", "Interactive list", "Reaction message"],
    correctAnswers: ["Template message"],
    topics: ["Message Types", "Pricing & Messaging Limits"]
  },
  {
    id: 128,
    question: "Which objects are nested inside a template object? (Choose two.)",
    options: ["Language object", "Parameter object", "Section object", "Org object"],
    correctAnswers: ["Language object", "Parameter object"],
    topics: ["Message Types"]
  },
  {
    id: 129,
    question: "When using the WhatsApp Business Platform for e-commerce, which setup lets you send product listings in messages?",
    options: [
      "Interactive message with a product catalog",
      "Template with media placeholder",
      "Session message with coupon",
      "Business profile update"
    ],
    correctAnswers: ["Interactive message with a product catalog"],
    topics: ["Message Types"]
  },

  // ---------- Analytics ----------
  {
    id: 130,
    question: "Which endpoint do you use to get messaging, conversation and template analytics?",
    options: [
      "GET /<WHATSAPP_BUSINESS_ACCOUNT_ID>?fields=...",
      "GET /<PHONE_NUMBER_ID>/insights",
      "GET /<APP_ID>/analytics",
      "The Conversions API"
    ],
    correctAnswers: ["GET /<WHATSAPP_BUSINESS_ACCOUNT_ID>?fields=..."],
    topics: ["Analytics"]
  },
  {
    id: 131,
    question: "Which parameter is required for template_analytics, and what is its limit?",
    options: ["template_ids, max 10", "template_ids, max 100", "phone_numbers, max 10", "country_codes, max 5"],
    correctAnswers: ["template_ids, max 10"],
    topics: ["Analytics"]
  },
  {
    id: 132,
    question: "Which are required filtering parameters for the messaging analytics field? (Choose two.)",
    options: ["start and end (UNIX timestamps)", "granularity", "phone_numbers", "country_codes"],
    correctAnswers: ["start and end (UNIX timestamps)", "granularity"],
    topics: ["Analytics"]
  },
  {
    id: 133,
    question: "Which analytics type includes the number of URL button and quick reply button clicks?",
    options: ["Template analytics", "Messaging analytics", "Conversation analytics", "Ads Manager reports"],
    correctAnswers: ["Template analytics"],
    topics: ["Analytics"]
  },

  // ---------- Quality ----------
  {
    id: 134,
    question: "What factors determine marketing template quality? (Choose two.)",
    options: ["Read rates", "Traditional metrics like blocks and reports", "Message content length", "Webhook frequency"],
    correctAnswers: ["Read rates", "Traditional metrics like blocks and reports"],
    topics: ["Quality"]
  },
  {
    id: 135,
    question: "Which webhook should you subscribe to for real-time template quality changes?",
    options: ["message_template_quality_update", "phone_number_quality_update", "account_alerts", "template_category_update"],
    correctAnswers: ["message_template_quality_update"],
    topics: ["Quality", "Webhooks"]
  },
  {
    id: 136,
    question: "Where can a business monitor template read rates in real time?",
    options: ["The template metrics dashboard in WhatsApp Manager", "Events Manager", "Security Center", "The App Dashboard"],
    correctAnswers: ["The template metrics dashboard in WhatsApp Manager"],
    topics: ["Quality", "Analytics"]
  },
  {
    id: 137,
    question: "Which quality rating tiers does WhatsApp assign to templates?",
    options: ["High, Medium, Low", "Excellent, Good, Fair", "Gold, Silver, Bronze", "Safe, Warning, Critical"],
    correctAnswers: ["High, Medium, Low"],
    topics: ["Quality"]
  },
  {
    id: 138,
    question: "What are the possible consequences of a template that keeps getting negative feedback? (Choose two.)",
    options: ["It is paused", "It is disabled after repeated pauses", "The WhatsApp Business account is permanently banned", "Business verification is revoked"],
    correctAnswers: ["It is paused", "It is disabled after repeated pauses"],
    topics: ["Quality", "Message Templates"]
  },

  // ---------- Error codes & support ----------
  {
    id: 139,
    question: "What is the recommended way to handle Cloud API errors?",
    options: [
      "Build error handling logic around code values and details payload properties",
      "Rely on error titles",
      "Use HTTP status codes only",
      "Ignore error codes and read error messages"
    ],
    correctAnswers: ["Build error handling logic around code values and details payload properties"],
    topics: ["Error Codes & Support"]
  },
  {
    id: 140,
    question: "Error 132000 is returned when sending a template. What is the cause?",
    options: [
      "The number of variable parameter values doesn't match the template definition",
      "The template doesn't exist in that language or isn't approved",
      "The translated text is too long",
      "The access token expired"
    ],
    correctAnswers: ["The number of variable parameter values doesn't match the template definition"],
    topics: ["Error Codes & Support", "Message Templates"]
  },
  {
    id: 141,
    question: "Error 132001 is returned when sending a template. What should you check?",
    options: [
      "That the template is approved and the name and language locale are correct",
      "That the parameter count matches",
      "That the webhook is subscribed",
      "That the phone number is registered"
    ],
    correctAnswers: ["That the template is approved and the name and language locale are correct"],
    topics: ["Error Codes & Support", "Message Templates"]
  },
  {
    id: 142,
    question: "Error code 0 (AuthException, HTTP 401) usually means what?",
    options: [
      "The access token expired or was invalidated; get a new one",
      "The app lacks a permission",
      "The template doesn't exist",
      "Rate limit reached"
    ],
    correctAnswers: ["The access token expired or was invalidated; get a new one"],
    topics: ["Error Codes & Support", "Access Tokens"]
  },
  {
    id: 143,
    question: "You get error 10 or 131005 (permission denied). Which tool should you use first?",
    options: ["The access token debugger", "Graph API Explorer to resend the message", "Events Manager", "Security Center"],
    correctAnswers: ["The access token debugger"],
    topics: ["Error Codes & Support", "Access Tokens"]
  },
  {
    id: 144,
    question: "When contacting support about a token problem, what should you share instead of the access token?",
    options: ["The response of the debug token API", "The app secret", "A screenshot of the token", "The system user password"],
    correctAnswers: ["The response of the debug token API"],
    topics: ["Error Codes & Support", "Access Tokens"]
  },
  {
    id: 145,
    question: "What does error 131047 mean?",
    options: [
      "More than 24 hours have passed since the customer last replied (re-engagement message)",
      "The recipient blocked the business",
      "The template parameter count doesn't match",
      "Rate limit hit"
    ],
    correctAnswers: ["More than 24 hours have passed since the customer last replied (re-engagement message)"],
    topics: ["Error Codes & Support"]
  },
  {
    id: 146,
    question: "Which phone number types may not reliably receive one-time password codes during registration? (Choose two.)",
    options: ["Toll-free numbers", "1-800 numbers", "Mobile numbers", "Landline numbers with voice verification"],
    correctAnswers: ["Toll-free numbers", "1-800 numbers"],
    topics: ["Error Codes & Support", "Onboarding & Migration"]
  },
  {
    id: 147,
    question: "How long can a business verification decision take?",
    options: ["From 10 minutes to 14 business days", "Always 24 hours", "Up to 30 days", "Up to 2 hours"],
    correctAnswers: ["From 10 minutes to 14 business days"],
    topics: ["Business Verification"]
  },
  {
    id: 148,
    question: "Where can your client check the business verification status?",
    options: ["Security Center", "Events Manager", "WhatsApp Manager > Templates", "App Dashboard > Roles"],
    correctAnswers: ["Security Center"],
    topics: ["Business Verification"]
  },
  {
    id: 149,
    question: "A verified client edits their business details. What happens?",
    options: [
      "They must complete business verification again",
      "Nothing changes",
      "Their phone numbers are deregistered",
      "Their templates are paused"
    ],
    correctAnswers: ["They must complete business verification again"],
    topics: ["Business Verification"]
  },
  {
    id: 150,
    question: "What is a requirement for a business to be eligible for business verification?",
    options: ["Physical address", "Account on WhatsApp Business Platform", "Facebook Page", "Business website"],
    correctAnswers: ["Physical address"],
    topics: ["Business Verification"]
  },
  {
    id: 151,
    question: "How is the severity of a Direct Support ticket determined?",
    options: [
      "By the percentage of messages and operations affected, not by who is affected",
      "By the size of the client",
      "By the partner tier",
      "By the order in which tickets are submitted only"
    ],
    correctAnswers: ["By the percentage of messages and operations affected, not by who is affected"],
    topics: ["Error Codes & Support"]
  },
  {
    id: 152,
    question: "A non-enterprise developer (not a service partner) finds a bug. Where should they go?",
    options: [
      "Developer support, the developer community, or a bug report",
      "A Direct Support ticket",
      "Security Center",
      "Events Manager"
    ],
    correctAnswers: ["Developer support, the developer community, or a bug report"],
    topics: ["Error Codes & Support"]
  },
  {
    id: 153,
    question: "What is the target initial response time for Direct Support tickets?",
    options: ["Within 24 hours on business days", "Within 1 hour, 24/7", "Within 72 hours", "Within 14 business days"],
    correctAnswers: ["Within 24 hours on business days"],
    topics: ["Error Codes & Support"]
  }
];

export const QUIZ_SIZE = 20;

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

export const questions: Question[] = shuffle(baseQuestions).slice(0, QUIZ_SIZE);

// Shuffle options for a single question
export function shuffleQuestionOptions(question: Question): Question {
  return { ...question, options: shuffle(question.options) };
}

// A fresh random set of questions, with shuffled options, on every start
export function getQuestionsWithShuffledOptions(): Question[] {
  return shuffle(baseQuestions).slice(0, QUIZ_SIZE).map(shuffleQuestionOptions);
}
