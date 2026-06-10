import { type IFaq } from './Faqs.types'

/**
 * Seed data for the FAQs page.
 *
 * This is a first-pass set of frequently asked questions, adapted from
 * existing guides and troubleshooting content across the docs. It exists so
 * the FAQs page has realistic content while the dedicated FAQs API is built.
 *
 * See `Faqs.utils.ts` for how this is consumed.
 */
export const FAQS: IFaq[] = [
  // Account & Billing
  {
    id: 'what-are-organizations-and-projects',
    question: 'What are organizations and projects?',
    answer:
      'The Supabase Platform has "organizations" and "projects". An organization may contain multiple projects. Each project is a dedicated Supabase instance with all of its sub-services, including Storage, Auth, Edge Functions, and Realtime. Each organization has a single subscription with a single plan (Free, Pro, Team, or Enterprise), and project add-ons such as Compute, IPv4, and Log Drains are configured per project but billed to the organization.',
    category: 'Account & Billing',
    keywords: ['organizations', 'projects', 'billing', 'subscription', 'plans'],
  },
  {
    id: 'how-many-free-projects-can-i-have',
    question: 'How many free projects can I have?',
    answer:
      'You are entitled to two active free projects per organization. Paused projects do not count towards your quota. Free project limits are counted across all members with the Owner or Admin role, so if another member has already used their free project quota, you may not be able to launch another free project in that organization.',
    category: 'Account & Billing',
    keywords: ['free plan', 'projects', 'limits', 'billing'],
  },
  {
    id: 'can-i-mix-free-and-paid-projects',
    question: 'Can I mix free and paid projects in a single organization?',
    answer:
      'No. The subscription plan is set at the organization level, so it is not possible to mix paid and free projects inside a single organization. You can, however, have a paid organization and a free organization, and use self-serve project transfers to move projects between them as needed.',
    category: 'Account & Billing',
    keywords: ['billing', 'organizations', 'plans', 'project transfer'],
  },

  // Auth
  {
    id: 'how-does-mfa-work',
    question: 'How does multi-factor authentication (MFA) work?',
    answer:
      'Supabase Auth supports multi-factor authentication using Time-based One-Time Passwords (TOTP) and phone-based factors. Once a user enrolls a factor, subsequent sign-ins require an additional verification step (an "Authenticator Assurance Level 2" session) before access is granted. You can enforce MFA for sensitive operations using Row Level Security policies that check the session\'s authenticator assurance level.',
    category: 'Auth',
    keywords: ['mfa', '2fa', 'totp', 'authentication', 'security'],
  },
  {
    id: 'how-do-i-set-up-custom-smtp',
    question: 'How do I set up a custom SMTP server for auth emails?',
    answer:
      'By default, Supabase sends authentication emails (sign-up confirmation, password reset, magic links) from a shared address with a low rate limit, suitable only for testing. To send emails from your own domain and remove rate limits, configure a custom SMTP provider under Project Settings > Auth > SMTP Settings, providing your SMTP host, port, username, password, and sender details.',
    category: 'Auth',
    keywords: ['smtp', 'email', 'auth', 'rate limits'],
  },
  {
    id: 'how-does-session-management-work',
    question: 'How does session management work?',
    answer:
      'When a user signs in, Supabase Auth issues a short-lived JWT access token (default one hour) and a longer-lived refresh token. The client SDKs automatically refresh the access token before it expires. You can configure session timeouts, refresh token reuse intervals, and inactivity timeouts in Project Settings > Auth > Sessions to suit your security requirements.',
    category: 'Auth',
    keywords: ['sessions', 'jwt', 'refresh token', 'auth'],
  },

  // Database
  {
    id: 'which-connection-string-should-i-use',
    question: 'Which connection string should I use?',
    answer:
      "Supabase provides several connection strings: a direct connection (best for persistent servers and migrations), Supavisor in transaction mode (best for serverless functions, since it pools connections and supports IPv4), and Supavisor in session mode (for clients that need full Postgres protocol support, such as some ORMs). Pick the one that matches your client's connection lifecycle and IPv4/IPv6 requirements.",
    category: 'Database',
    keywords: ['connection string', 'pooling', 'supavisor', 'postgres'],
  },
  {
    id: 'how-does-table-partitioning-improve-performance',
    question: 'How does table partitioning improve performance?',
    answer:
      'Partitioning splits a large table into smaller physical pieces ("partitions") while still being queried as a single logical table. This can significantly speed up queries that filter on the partition key (since Postgres can skip irrelevant partitions), make maintenance tasks like vacuuming faster, and allow old partitions to be dropped quickly instead of running large delete operations.',
    category: 'Database',
    keywords: ['partitioning', 'performance', 'postgres', 'tables'],
  },
  {
    id: 'can-replication-be-configured-in-the-dashboard',
    question: 'Can replication be configured in the Dashboard?',
    answer:
      'Logical replication publications and subscriptions can be managed via the Database > Replication section of the Dashboard for supported configurations. For more advanced setups, such as replicating to external destinations, you may need to configure publications and replication slots manually using SQL.',
    category: 'Database',
    keywords: ['replication', 'dashboard', 'logical replication', 'postgres'],
  },

  // Storage
  {
    id: 'how-do-i-manage-bucket-permissions',
    question: 'How do I manage bucket permissions?',
    answer:
      'Storage buckets can be public or private. For private buckets, access is controlled using Row Level Security policies on the `storage.objects` table, just like any other Postgres table. You can write policies that restrict uploads, downloads, and deletes based on the authenticated user, folder structure, or custom metadata.',
    category: 'Storage',
    keywords: ['storage', 'buckets', 'permissions', 'rls'],
  },
  {
    id: 'what-are-the-upload-size-limits',
    question: 'What are the file upload size limits?',
    answer:
      'The default file size limit is 50MB per file, but this can be increased up to 5GB depending on your plan, configurable in Project Settings > Storage. For files larger than 6MB, we recommend using the resumable (TUS) upload protocol supported by the storage client libraries to handle uploads reliably over unstable connections.',
    category: 'Storage',
    keywords: ['storage', 'upload', 'limits', 'tus'],
  },
  {
    id: 'does-storage-support-image-transformations',
    question: 'Does Storage support image transformations?',
    answer:
      'Yes. Supabase Storage can transform images on the fly by adding query parameters to the asset URL, such as `width`, `height`, `resize`, and `quality`. Transformed images are cached at the edge, so repeated requests for the same transformation are served quickly without re-processing the original file.',
    category: 'Storage',
    keywords: ['storage', 'images', 'transformations', 'cdn'],
  },

  // Realtime
  {
    id: 'how-does-realtime-subscription-filtering-work',
    question: 'How does Realtime subscription filtering work?',
    answer:
      'Postgres Changes subscriptions can be filtered by schema, table, event type (INSERT, UPDATE, DELETE), and a single equality filter on a column value. For more complex filtering, or to broadcast custom events to specific groups of clients, use Broadcast channels combined with database triggers.',
    category: 'Realtime',
    keywords: ['realtime', 'subscriptions', 'filters', 'postgres changes'],
  },
  {
    id: 'what-are-realtime-connection-limits',
    question: 'What are the connection limits for Realtime?',
    answer:
      'Concurrent Realtime connection limits depend on your plan, ranging from 200 concurrent connections on the Free plan up to higher limits on Pro and above, with add-ons available to scale further. Each client establishes one WebSocket connection regardless of how many channels it subscribes to.',
    category: 'Realtime',
    keywords: ['realtime', 'connections', 'limits', 'websockets'],
  },
  {
    id: 'how-does-presence-work-in-realtime',
    question: 'How does Presence work in Realtime?',
    answer:
      "Presence lets you track which users are currently subscribed to a channel and share state between them, such as cursor positions or online status. Each client tracks its own state with `channel.track()`, and Supabase synchronizes presence state across all clients on that channel, emitting `sync`, `join`, and `leave` events as users connect and disconnect.",
    category: 'Realtime',
    keywords: ['realtime', 'presence', 'channels', 'collaboration'],
  },

  // Edge Functions
  {
    id: 'what-are-edge-function-execution-limits',
    question: 'What are the execution limits for Edge Functions?',
    answer:
      'Edge Functions run with a maximum of 256MB memory and up to 2 seconds of CPU time per request (excluding async I/O wait time). The wall-clock duration limit for a worker is 150 seconds on the Free plan and 400 seconds on paid plans, after which the worker is shut down and a new one is started for subsequent requests.',
    category: 'Edge Functions',
    keywords: ['edge functions', 'limits', 'memory', 'cpu'],
  },
  {
    id: 'how-does-regional-invocation-work',
    question: 'How does regional invocation of Edge Functions work?',
    answer:
      'By default, Edge Functions are executed in the region closest to the client making the request. If your function needs to run close to your database to minimize latency (for example, for transactional workloads), you can pin it to a specific region using the `x-region` header or the `region` option in the Functions client.',
    category: 'Edge Functions',
    keywords: ['edge functions', 'regions', 'latency', 'deployment'],
  },
  {
    id: 'why-do-edge-functions-have-cold-starts',
    question: 'Why do Edge Functions sometimes feel slow on the first request?',
    answer:
      'Edge Function workers are spun up on demand and reused for subsequent requests within their wall-clock limit. The first request after a period of inactivity may incur a "cold start" while the runtime boots and your function code is loaded. Keeping dependencies minimal and avoiding heavy initialization at the top level of your function reduces cold start time.',
    category: 'Edge Functions',
    keywords: ['edge functions', 'cold start', 'performance', 'deno'],
  },

  // AI & Vectors
  {
    id: 'how-do-i-enable-pgvector',
    question: 'How do I store and query vectors in Supabase?',
    answer:
      'Supabase supports vector storage and similarity search through pgvector, a Postgres extension. Enable it by running `create extension vector;`, then add a `vector` column to a table to store embeddings. You can query for similar vectors using distance operators like `<->` (Euclidean), `<#>` (inner product), or `<=>` (cosine distance), and create an index (HNSW or IVFFlat) to speed up large-scale searches.',
    category: 'AI & Vectors',
    keywords: ['ai', 'pgvector', 'embeddings', 'vector search'],
  },
  {
    id: 'what-are-embeddings',
    question: 'What are embeddings and how are they generated?',
    answer:
      'Embeddings are numerical vector representations of data (text, images, audio) that capture semantic meaning, such that similar inputs produce vectors that are close together in vector space. They are typically generated by passing data through a machine learning model (such as OpenAI\'s embedding models or open-source alternatives) and then stored in a `vector` column for similarity search.',
    category: 'AI & Vectors',
    keywords: ['ai', 'embeddings', 'vectors', 'machine learning'],
  },
  {
    id: 'what-is-the-vecs-client',
    question: 'What is the Vecs client and when should I use it?',
    answer:
      'Vecs is a Python client for managing collections of vector embeddings in Postgres, built on top of pgvector. It provides a simple API for creating collections, upserting embeddings with metadata, and querying for nearest neighbors, making it a good fit for prototyping AI applications without writing raw SQL.',
    category: 'AI & Vectors',
    keywords: ['ai', 'vecs', 'python', 'embeddings'],
  },

  // Platform & Projects
  {
    id: 'how-do-database-branches-work',
    question: 'How do database branches work?',
    answer:
      'Branching creates an isolated copy of your project, including database schema and Edge Functions, that you can use for development and testing without affecting production. Branches can be created from a Git branch (with automatic preview deployments) or manually from the Dashboard, and changes can be merged back to production once verified.',
    category: 'Platform & Projects',
    keywords: ['branching', 'platform', 'preview', 'development'],
  },
  {
    id: 'what-happens-when-a-project-is-paused',
    question: 'What happens when a project is paused?',
    answer:
      'Free plan projects that have no API requests for an extended period are automatically paused to conserve resources. While paused, the database and APIs are unavailable, but your data is retained. You can restore a paused project at any time from the Dashboard, which restarts the database and brings the project back online.',
    category: 'Platform & Projects',
    keywords: ['platform', 'pausing', 'free plan', 'projects'],
  },
  {
    id: 'can-i-transfer-a-project-to-another-organization',
    question: 'Can I transfer a project to another organization?',
    answer:
      'Yes, self-serve project transfers let you move a project from one organization to another, as long as you have the required permissions in both organizations and the destination organization has space within its project quota. The transfer preserves your database, configuration, and most settings.',
    category: 'Platform & Projects',
    keywords: ['platform', 'project transfer', 'organizations'],
  },

  // Security
  {
    id: 'what-is-row-level-security',
    question: 'What is Row Level Security (RLS) and why does it matter?',
    answer:
      'Row Level Security is a Postgres feature that lets you define policies controlling which rows a user can select, insert, update, or delete, based on attributes of the request such as the authenticated user\'s ID. Because Supabase exposes your database directly via the API, enabling RLS on any table containing sensitive data is essential to prevent unauthorized access.',
    category: 'Security',
    keywords: ['rls', 'security', 'policies', 'postgres'],
  },
  {
    id: 'how-do-i-implement-column-level-security',
    question: 'How do I implement column-level security?',
    answer:
      'While RLS controls access to entire rows, you can restrict access to specific columns using Postgres column privileges (`GRANT`/`REVOKE`) combined with views that expose only the allowed columns to certain roles. This is useful when some users should see a row but not all of its sensitive fields, such as internal notes or billing details.',
    category: 'Security',
    keywords: ['security', 'column-level security', 'rls', 'views'],
  },
  {
    id: 'how-do-i-restrict-network-access-to-my-project',
    question: 'How do I restrict network access to my project?',
    answer:
      'Network restrictions let you allow-list specific IP ranges that are permitted to connect to your project\'s database and APIs, available on Pro plan and above. This is configured under Project Settings > Database > Network Restrictions, and is commonly used to limit access to known office or VPN IP ranges for additional defense in depth.',
    category: 'Security',
    keywords: ['security', 'network restrictions', 'firewall', 'platform'],
  },

  // Local Development & CLI
  {
    id: 'how-do-i-set-up-local-development',
    question: 'How do I set up local development with Supabase?',
    answer:
      'The Supabase CLI lets you run the entire Supabase stack locally using Docker, including the database, Auth, Storage, and Studio. Run `supabase init` to scaffold a project, then `supabase start` to launch the local stack. This lets you develop and test against a local environment that mirrors production before deploying changes.',
    category: 'Local Development & CLI',
    keywords: ['cli', 'local development', 'docker', 'supabase start'],
  },
  {
    id: 'how-do-database-migrations-work-with-the-cli',
    question: 'How do database migrations work with the CLI?',
    answer:
      'Migrations are plain SQL files stored in your project\'s `supabase/migrations` directory, each prefixed with a timestamp. You can create a new migration with `supabase migration new <name>`, apply migrations locally with `supabase db reset`, and push them to a remote project with `supabase db push`, keeping your database schema under version control.',
    category: 'Local Development & CLI',
    keywords: ['cli', 'migrations', 'database', 'version control'],
  },
  {
    id: 'how-do-i-generate-typescript-types',
    question: 'How do I generate TypeScript types from my database schema?',
    answer:
      'Run `supabase gen types typescript` (pointing at your local or remote project) to generate TypeScript definitions for your database tables, views, and functions. Passing these types to the `createClient` call from `supabase-js` gives you fully typed query results and autocompletion for table and column names.',
    category: 'Local Development & CLI',
    keywords: ['cli', 'typescript', 'types', 'supabase-js'],
  },
]
