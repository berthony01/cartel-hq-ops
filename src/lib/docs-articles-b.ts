export default [
  {
    "id": "asset-vault",
    "category": "sticker-tools",
    "title": "Upload and manage files in Asset Vault",
    "summary": "Store actual project artwork once and reuse applicable references.",
    "audience": "Project owners and authorized project administrators",
    "location": "Assets / Asset Vault",
    "prerequisites": [
      "A selected project",
      "An image you have permission to use"
    ],
    "sections": [
      {
        "title": "Upload source artwork",
        "body": [],
        "steps": [
          "Open Assets and confirm the project name.",
          "Under Add source material, choose the Asset type that describes the file, such as Logo, Mascot or Reference image.",
          "Choose file. General source uploads accept images up to 25MB.",
          "Press the displayed Upload action and wait for the file to appear in Creative library.",
          "Filter by asset type if needed. Use Open to view or download through the current short-lived link.",
          "Return to Project Profile, Brand Kit or Sticker Lab to choose the applicable saved asset."
        ]
      },
      {
        "title": "Private storage",
        "body": [
          "The vault is protected by project access. Previews and downloads use short-lived links. Do not copy an expiring preview URL as a permanent public asset address."
        ]
      },
      {
        "title": "Managed outputs and deletion",
        "body": [
          "Motion source and Telegram motion outputs are labeled Managed by Sticker Lab. Manage them through the studio rather than treating them as ordinary uploads. Deleting an ordinary asset cannot be undone through the displayed flow and can break references elsewhere. Check all uses and keep a backup before confirming deletion."
        ]
      },
      {
        "title": "Troubleshooting",
        "body": [
          "For a missing preview, allow the link to refresh and reopen the page. For an upload error, check type, size and selected project. A 25MB vault limit does not override the stricter PNG/JPEG 10MB logo requirement for branded broadcasts."
        ]
      },
      {
        "title": "Service Partner boundary",
        "body": [
          "This is an owner creative tool. The delegated Sticker tools scope does not grant Sticker Lab generation, uploads, pack publishing or native send tests. The project owner prepares and publishes packs first; a partner can then only schedule drops from published packs in the managed Sticker Drops panel."
        ]
      }
    ],
    "related": [
      "brand-kit",
      "project-identity",
      "sticker-pack",
      "sticker-failures"
    ]
  },
  {
    "id": "sticker-pack",
    "category": "sticker-tools",
    "title": "Plan and generate a sticker pack",
    "summary": "Use the five-step builder and test one sticker before generating a batch.",
    "audience": "Project owners and authorized project administrators; AI generation requires Pro",
    "location": "Sticker Lab → new pack or existing pack → Continue editing",
    "prerequisites": [
      "A selected project",
      "Pro allowance for AI generation",
      "Useful Brand Kit or reference artwork"
    ],
    "sections": [
      {
        "title": "Plan before spending",
        "body": [],
        "steps": [
          "Open Sticker Lab and start a new pack, or open an existing project pack and choose Continue editing.",
          "In Character & Brand, select the subject/reference artwork and optionally enter a character or brand name. Review the saved project context.",
          "In Creative Direction, choose Pack name and the direction shown by the builder. Enter the custom brief, optional visual notes and relevant purpose, audience, tone or pack rules.",
          "In Concept Studio, review and edit each planned sticker label, action and emoji. Save the plan before image generation. Optional AI suggestions are a separate deliberate operation.",
          "In Sticker Studio, generate one test sticker first. Read any confirmation and quota information before starting AI work.",
          "Review the test. Select particular remaining stickers or choose the remaining batch when you are satisfied.",
          "Wait for Generate → Background Removal → Transparency Check → Ready. Use Refresh status to inspect progress without initiating a new generation.",
          "Continue to Quality & Release for browser checks and Telegram release."
        ]
      },
      {
        "title": "What you should see",
        "body": [
          "The five stages remain inside one saved project pack. A saved concept plan is not a generated image. Successful image versions remain available in Version History."
        ]
      },
      {
        "title": "Live sticker protection",
        "body": [
          "A sticker marked Live on Telegram is locked against direct regeneration. Generate candidate creates reviewable replacement artwork while the existing live sticker remains in use. Candidate creation is not approval or replacement."
        ]
      },
      {
        "title": "Common mistakes",
        "body": [
          "Do not start a whole batch before confirming the character and reference. Do not click generation again just because a background task is still processing. Provider configuration, remaining allowance and project access can disable generation."
        ]
      },
      {
        "title": "Service Partner boundary",
        "body": [
          "This is an owner creative tool. The delegated Sticker tools scope does not grant Sticker Lab generation, uploads, pack publishing or native send tests. The project owner prepares and publishes packs first; a partner can then only schedule drops from published packs in the managed Sticker Drops panel."
        ]
      }
    ],
    "related": [
      "brand-kit",
      "asset-vault",
      "sticker-release",
      "sticker-versions",
      "sticker-failures"
    ]
  },
  {
    "id": "sticker-release",
    "category": "sticker-tools",
    "title": "Review, export and publish a sticker pack to Telegram",
    "summary": "Finish quality checks, select communities and confirm a real Telegram release.",
    "audience": "Project owners and authorized project administrators",
    "location": "Sticker Lab → saved pack → Quality & Release",
    "prerequisites": [
      "Generated and verified stickers",
      "A Ready connected community",
      "Telegram service available"
    ],
    "sections": [
      {
        "title": "Review and release",
        "body": [],
        "steps": [
          "Open Quality & Release. Allow server transparency, browser alpha and Telegram cutout checks to finish.",
          "Review each sticker visually as well as its checks. A checkerboard painted into an image is not real transparency.",
          "Adjust emoji and search keywords if needed and use Save emoji & keywords.",
          "Use Export / backup if you want an optional local copy of eligible stickers. Export is separate from Telegram publishing.",
          "In Community targets, select the verified groups you actually intend to receive the pack.",
          "Read the Publish & send to communities summary. For a new set, choose Publish pack & send and review the confirmation before confirming Publish & send.",
          "Check Published stickers, per-sticker Telegram status and each community result. Use Open sticker pack to inspect the actual Telegram set."
        ]
      },
      {
        "title": "The release path",
        "body": [
          "Quality checks, optional export, Telegram pack, communities and recurring Sticker Drops are distinct stages."
        ],
        "image": {
          "src": "/docs/screenshots/sticker-release.jpg",
          "alt": "Quality & Release: the five release stages and quality-check readiness.",
          "caption": "Quality & Release: the five release stages and quality-check readiness. Production example captured 30 September 2026. Your project, counts and status will differ."
        }
      },
      {
        "title": "One pack, one set",
        "body": [
          "The pack creates one Telegram sticker set shared with selected communities. Later eligible publishing adds missing reviewed stickers to the existing set instead of recreating it. Add to New Community sends the existing pack to newly selected groups. It does not create a duplicate set."
        ]
      },
      {
        "title": "Test and group capability",
        "body": [
          "Send test sticker to community posts a real native sticker to one selected verified group. Select exactly one group for that test. Basic groups and supergroups can receive the pack link and native stickers. Telegram’s official group sticker set is separate and optional."
        ]
      },
      {
        "title": "If a release is blocked",
        "body": [
          "Wait until checks finish, review failed stickers, verify selected group readiness and refresh Telegram status. Do not regard transient Loading, Not published or Bot not configured text during initial loading as a final state. Follow the loaded result."
        ]
      },
      {
        "title": "Service Partner boundary",
        "body": [
          "This is an owner creative tool. The delegated Sticker tools scope does not grant Sticker Lab generation, uploads, pack publishing or native send tests. The project owner prepares and publishes packs first; a partner can then only schedule drops from published packs in the managed Sticker Drops panel."
        ]
      }
    ],
    "related": [
      "connect-group",
      "sticker-pack",
      "sticker-drops",
      "sticker-failures"
    ]
  },
  {
    "id": "sticker-versions",
    "category": "sticker-tools",
    "title": "Use versions and review replacements for live stickers",
    "summary": "Keep the live Telegram sticker working while assessing a candidate.",
    "audience": "Project owners and authorized project administrators",
    "location": "Sticker Lab → Sticker Studio → sticker card",
    "prerequisites": [
      "A saved pack and an existing sticker"
    ],
    "sections": [
      {
        "title": "Review existing versions",
        "body": [
          "Version History holds successful generations. A/B/C variations may be offered by the current studio for eligible stickers. Generating variants is deliberate AI work; a Failed variation does not mean the current successful image disappeared."
        ]
      },
      {
        "title": "Replace a live sticker carefully",
        "body": [],
        "steps": [
          "Find the sticker marked Live on Telegram. Direct regeneration is locked to keep the live set synchronized.",
          "Choose Generate candidate only when ready for new AI work.",
          "Wait for the candidate to complete and inspect the quality and transparency.",
          "Use the offered review/approval replacement action only if you intend to change that specific Telegram sticker. Read the confirmation.",
          "Verify the returned result and the existing Telegram set. Until approval and replacement succeed, the previous live sticker remains the current live release."
        ]
      },
      {
        "title": "Separate actions",
        "body": [
          "A new generation, a candidate review, Current Motion approval and a Telegram replacement are not equivalent. Read the action summary to see whether it starts provider work, changes a saved pointer or changes Telegram."
        ]
      },
      {
        "title": "Troubleshooting",
        "body": [
          "Use the reported failure stage and Refresh status. Do not start repeated candidates while one is still running. Keep existing versions and the live set intact when investigating a failed candidate."
        ]
      },
      {
        "title": "Service Partner boundary",
        "body": [
          "This is an owner creative tool. The delegated Sticker tools scope does not grant Sticker Lab generation, uploads, pack publishing or native send tests. The project owner prepares and publishes packs first; a partner can then only schedule drops from published packs in the managed Sticker Drops panel."
        ]
      }
    ],
    "related": [
      "sticker-pack",
      "motion-studio",
      "sticker-release",
      "sticker-failures"
    ]
  },
  {
    "id": "motion-studio",
    "category": "sticker-tools",
    "title": "Create, approve and release animated stickers",
    "summary": "Follow the three motion stages and keep creation separate from release.",
    "audience": "Project owners and authorized project administrators; Pro and available motion allowance required",
    "location": "Sticker Studio or Quality & Release → Open Motion Studio",
    "prerequisites": [
      "An approved current static sticker",
      "Configured motion/media services",
      "An existing Telegram set for release"
    ],
    "sections": [
      {
        "title": "What motion changes",
        "body": [
          "Motion Studio attaches animation to one sticker. Generating motion does not immediately change the current static image, Current Motion or Telegram. A released motion derivative replaces that one sticker in the existing set; it does not automatically post a message to a group."
        ]
      },
      {
        "title": "Follow the motion workflow",
        "body": [],
        "steps": [
          "Open Motion Studio on the intended approved static sticker. Verify its image and label.",
          "In Create Motion, choose the offered quick preset or custom motion direction. Review the generation confirmation, which starts paid provider work.",
          "Wait for the version and inspect the preview. Choose Set Current Motion only for the version you approve; that approval alone does not publish to Telegram.",
          "Use Prepare for Telegram for the approved motion. Review its separate media-processing confirmation and wait for a Telegram-ready result.",
          "Use Release to Pack only when you intend to replace this one sticker inside the existing Telegram set. Read and confirm the real-change summary.",
          "Check Motion Live / Live in sticker pack and inspect the Telegram set. To send a community message, use the separate send action after selecting a Ready community."
        ]
      },
      {
        "title": "Expected states",
        "body": [
          "Create Motion, Prepare for Telegram and Release to Pack each show their own progress. Version History identifies Current Motion. Motion Live means the animated version is released in the pack, not that it was posted to every community."
        ]
      },
      {
        "title": "Failures and cost",
        "body": [
          "The confirmations explain billable provider work and no automatic retry. A normalization-only retry is different from generating another motion version or repeating background removal. Follow the specific offered recovery; do not restart the entire pipeline unnecessarily."
        ]
      },
      {
        "title": "Service Partner boundary",
        "body": [
          "This is an owner creative tool. The delegated Sticker tools scope does not grant Sticker Lab generation, uploads, pack publishing or native send tests. The project owner prepares and publishes packs first; a partner can then only schedule drops from published packs in the managed Sticker Drops panel."
        ]
      }
    ],
    "related": [
      "sticker-release",
      "sticker-versions",
      "sticker-failures",
      "plans"
    ]
  },
  {
    "id": "sticker-drops",
    "category": "sticker-tools",
    "title": "Schedule recurring Sticker Drops",
    "summary": "Configure a per-group schedule, then deliberately enable it.",
    "audience": "Project owners and authorized administrators; Service Partners with Sticker tools scope for published packs only. Pro required for saving or enabling",
    "location": "Sticker Drops",
    "prerequisites": [
      "A published project sticker pack",
      "A Ready connected group"
    ],
    "sections": [
      {
        "title": "Configure a schedule",
        "body": [],
        "steps": [
          "Open Sticker Drops for the selected project. Choose Configure for the intended group, or Edit for an existing schedule.",
          "Choose the published pack. Confirm the Group field matches your intended community.",
          "Choose 15, 30, 60 or 120 minutes, or Custom between 15 and 720 minutes.",
          "Set Active from and Active until. Use the same start and end for all-day delivery.",
          "Set Daily cap and the schedule Timezone using the valid timezone identifier shown by the form, such as America/New_York.",
          "Choose Silent posting, No immediate repeat and either the whole approved pack or selected stickers as offered.",
          "Press Save schedule. For a new schedule, saving does not start drops. Use Enable sticker drops when ready to start delivery.",
          "Check Active, next due time and Delivery history."
        ]
      },
      {
        "title": "Where the settings are",
        "body": [
          "The schedule dialog keeps the group, pack, interval, time window and cap together."
        ],
        "image": {
          "src": "/docs/screenshots/sticker-drops.jpg",
          "alt": "Edit sticker drops: pack selection, frequency, active window, cap and timezone.",
          "caption": "Edit sticker drops: pack selection, frequency, active window, cap and timezone. Production example captured 30 September 2026. Your project, counts and status will differ."
        }
      },
      {
        "title": "Pause versus delete",
        "body": [
          "Pause drops stops that schedule while preserving its settings. Emergency pause applies across the project and preserves each schedule’s configuration and individual state. Lifting it does not turn an individually paused schedule into an active one. Delete schedule removes the configuration; use it deliberately."
        ]
      },
      {
        "title": "Timing limitation",
        "body": [
          "The server scheduler checks due drops every five minutes. A drop can arrive a few minutes after its displayed due time. A paused schedule, daily cap, inactive time window or bot failure can prevent a send."
        ]
      },
      {
        "title": "Next step",
        "body": [
          "Review Delivery history instead of repeatedly saving the same configuration to force delivery."
        ]
      },
      {
        "title": "Service Partner boundary",
        "body": [
          "In a delegated client workspace, Sticker tools is the published-pack Sticker Drops panel in /telegram. Partners can save, enable, disable and delete schedules for already published packs and connected groups. They cannot generate or upload stickers, publish packs, run native send tests or use the project emergency pause, which stays with the owner."
        ]
      }
    ],
    "related": [
      "sticker-release",
      "connect-group",
      "troubleshoot-delivery"
    ]
  },
  {
    "id": "plans",
    "category": "plans-billing",
    "title": "Free and Pro: what is included",
    "summary": "Use the advertised plan information and the selected project’s current billing status.",
    "audience": "Community owners and prospective customers",
    "location": "Homepage pricing; Settings & Billing → Plan & Billing",
    "prerequisites": [],
    "sections": [
      {
        "title": "Current advertised plans",
        "body": [],
        "rows": [
          [
            "Free: $0",
            "No card required; one project and one Telegram community; identity/profile and welcome setup, testing and delivery."
          ],
          [
            "Pro: $49/month",
            "Everything in Free plus AI stickers, motion and concepts, X Missions, Sticker Drops, auto-posting, official broadcasts, Project Inbox and Launch Watch."
          ],
          [
            "Pro monthly allowances",
            "100 static AI stickers, 10 motion AI stickers and 100 X Missions per month."
          ]
        ]
      },
      {
        "title": "Check the actual project",
        "body": [],
        "steps": [
          "Select the intended project.",
          "Open Settings & Billing and read Plan & Billing.",
          "Check the displayed plan, lifecycle or cancellation state and any allowance notice before starting paid work.",
          "Complete Project Identity if the upgrade control asks you to do so.",
          "Use the displayed Upgrade or Manage Billing control according to the current status."
        ]
      },
      {
        "title": "Important boundaries",
        "body": [
          "The platform owner account displays unrestricted access and does not represent Free or Pro customer limits. Service Partner approval does not include a client subscription or unlimited client AI usage. Each client pays Cartel HQ directly for its own plan.",
          "Pro is listed at $49/month, but checkout has not yet been proven with a completed customer purchase. If the upgrade option is not shown for your project, Pro purchase is not open for that project yet. Do not pay anyone outside the signed-in billing page."
        ]
      },
      {
        "title": "No paid action just for reading",
        "body": [
          "Reading these public guides does not start a subscription, run AI generation or send a Telegram message."
        ]
      }
    ],
    "related": [
      "upgrade-billing",
      "create-project",
      "partner-program-overview",
      "sticker-pack"
    ]
  },
  {
    "id": "upgrade-billing",
    "category": "plans-billing",
    "title": "Upgrade, manage or cancel a subscription",
    "summary": "Use the owner’s existing billing controls and wait for confirmed subscription status.",
    "audience": "The selected project’s authorized billing owner",
    "location": "Settings & Billing → Plan & Billing",
    "prerequisites": [
      "A selected project",
      "Complete Project Identity for checkout",
      "Your own billing authorization"
    ],
    "sections": [
      {
        "title": "Upgrade to Pro",
        "body": [],
        "steps": [
          "Select the project and open Plan & Billing.",
          "If Complete Project Identity is shown, follow it and save the required profile fields, then return.",
          "Review the plan and current policy consent. Agree only after reading the linked policies.",
          "If an Upgrade to Pro control is displayed for your project, choose it. The current advertised price is $49/month. If no upgrade control is displayed, Pro purchase is not open for that project yet.",
          "Review the actual Stripe checkout, price and terms before paying.",
          "Return to Cartel HQ and wait for the confirmed billing status. Returning from checkout alone is not proof that Pro has activated."
        ]
      },
      {
        "title": "Manage or cancel",
        "body": [],
        "steps": [
          "Open the same project’s Plan & Billing section.",
          "Use Manage Billing when it is available for your subscription.",
          "In the billing portal, review the subscription and use the relevant management or cancellation option.",
          "Return and inspect the confirmed plan state. If the product shows an end date after cancellation, use that date rather than assuming immediate termination."
        ]
      },
      {
        "title": "Troubleshooting",
        "body": [
          "For payment attention or past-due states, use the displayed billing-management control. If the return page has not updated, allow subscription processing to finish and refresh the plan view. Do not buy repeatedly to force activation."
        ]
      },
      {
        "title": "Access limits",
        "body": [
          "A Service Partner cannot manage the client’s billing, change subscription ownership or take over the project. Do not send your password or payment-card details to a partner. Checkout and portal screens were not transacted during this audit."
        ]
      }
    ],
    "related": [
      "plans",
      "project-identity",
      "partner-access",
      "troubleshoot-access"
    ]
  },
  {
    "id": "partner-program-overview",
    "category": "partner-program",
    "title": "Understand the Service Partner Program",
    "summary": "Offer independent services while clients retain ownership and pay Cartel HQ directly.",
    "audience": "Independent service businesses and prospective clients",
    "location": "Public Service Partner Program; signed-in Partners",
    "prerequisites": [],
    "sections": [
      {
        "title": "Current status and model",
        "body": [
          "The platform is public. Service Partner application status is shown on the public program page, and approved partners work under the displayed agreement. Some programs may be limited by location or approval. There is no fee to apply or be approved and no purchase required for approval.",
          "Partners can charge their own clients for services they agree to deliver using actual Cartel HQ tools. Cartel HQ does not pay commissions, guarantee leads, clients, income or results under this program. The Affiliate Program remains closed and deferred."
        ]
      },
      {
        "title": "Recommended client workflow",
        "body": [],
        "steps": [
          "Agree your service scope, price, responsibilities and confidentiality in your own agreement.",
          "The client creates its own Cartel HQ account and project and chooses its own plan.",
          "The client invites the approved Service Partner through Service Partner access using only the needed permission scopes.",
          "The partner accepts the invitation in its own account and works within those scopes.",
          "Document what was delivered and have the client review it. The client can reduce or revoke access at any time using the product controls."
        ]
      },
      {
        "title": "Subscriptions and marketing rules",
        "body": [
          "Clients pay Cartel HQ directly. Partners may not resell, mark up or collect payment for Cartel HQ subscriptions. Partners handle their own service fees, taxes, client support and refund policy.",
          "Use the current agreement and required disclosure for promotion. Do not claim to be Cartel HQ staff, promise earnings or investment returns, guarantee token safety or results, use fake engagement, or promote features that are not live. Approval is not automatic access to any client project."
        ]
      },
      {
        "title": "What to do next",
        "body": [
          "Read the current Service Partner Agreement before applying or engaging a partner. Program status and terms can change; the live Partners page shows the current gate."
        ]
      }
    ],
    "related": [
      "partner-apply",
      "partner-access",
      "plans"
    ]
  },
  {
    "id": "partner-apply",
    "category": "partner-program",
    "title": "Apply and understand the partner dashboard",
    "summary": "Use the current application flow and wait for review before expecting partner access.",
    "audience": "Adults or authorized business representatives eligible under the current agreement",
    "location": "Sign in → Partners",
    "prerequisites": [
      "A Cartel HQ account",
      "Eligibility under the current Service Partner Agreement"
    ],
    "sections": [
      {
        "title": "Apply",
        "body": [],
        "steps": [
          "Open Partners while signed in. Read the current Service Partner Program status and agreement.",
          "Enter About your services. Describe the services, experience, intended customers and promotion channels honestly; the current field allows up to 1,000 characters.",
          "Complete the required agreement consent only if you agree.",
          "Choose Submit application. Wait for the displayed submission status; submitting is not approval.",
          "The platform owner reviews the application. Follow any status or agreement action displayed in your account."
        ]
      },
      {
        "title": "After approval",
        "body": [
          "Approval does not grant client access. The client must invite your own sign-in email to its project. The current implementation includes Pending invitations with Accept or Decline and Managed projects with Switch to project. Accepted access remains limited to the scopes the client chose."
        ]
      },
      {
        "title": "Verification limit",
        "body": [
          "The audit verified the open application screen and client-side invitation controls. It could not confirm the authenticated approved-partner dashboard with an approved partner account. No application, agreement acceptance or client invitation was submitted during the audit."
        ]
      },
      {
        "title": "Common mistake",
        "body": [
          "Do not create client accounts with a shared password or assume a later ownership-transfer button exists. Client-owned projects with scoped partner access are the supported workflow described here."
        ]
      }
    ],
    "related": [
      "partner-program-overview",
      "partner-access",
      "create-project"
    ]
  },
  {
    "id": "partner-access",
    "category": "partner-program",
    "title": "Invite, limit or revoke a Service Partner",
    "summary": "Grant specific project work without transferring ownership or billing control.",
    "audience": "Client project owners; approved partners accept through their own accounts",
    "location": "Settings & Billing → Service Partner access",
    "prerequisites": [
      "A client-owned selected project",
      "The approved partner’s Cartel HQ sign-in email"
    ],
    "sections": [
      {
        "title": "Invite the partner",
        "body": [],
        "steps": [
          "Select your own client project and open Settings & Billing.",
          "Find Service Partner access. Enter the partner’s existing Cartel HQ sign-in email, not a Telegram handle.",
          "Select only the permissions needed for the agreed work. Review all checked scopes before sending.",
          "Choose Send invitation. The partner must accept in its own Partners screen before the delegated access becomes active.",
          "Review the access entry and status. An invitation is not an ownership transfer."
        ]
      },
      {
        "title": "Available scopes",
        "body": [],
        "rows": [
          [
            "Project identity",
            "Project Profile identity work."
          ],
          [
            "Community management",
            "Basic welcome controls for groups the client already connected; no bot connect, reconnect or disconnect, admin-permission setup or Launch Watch CTA settings."
          ],
          [
            "Broadcasts",
            "Plain-text posts to connected groups: Review broadcast, then Post broadcast. No branded media, logo, CTA or setup controls."
          ],
          [
            "Launch Watch communications",
            "Updates for existing eligible launches: Preview and send, then Send update. No lifecycle, schedule, contract or launcher administration."
          ],
          [
            "Sticker tools",
            "The published-pack Sticker Drops panel in /telegram. No Sticker Lab generation, uploads, pack publishing, native send tests or emergency pause."
          ],
          [
            "Missions",
            "Read history, metrics and timeline, and edit project-wide future defaults. No delegated start, close, resurface or advanced controls."
          ],
          [
            "Project inbox",
            "Read and reply to member conversations; uncertain deliveries are acknowledged, never resent automatically."
          ]
        ],
        "image": {
          "src": "/docs/screenshots/partner-access.jpg",
          "alt": "Service Partner access: partner sign-in email, seven permission scopes and Send invitation.",
          "caption": "Service Partner access: partner sign-in email, seven permission scopes and Send invitation. Production example captured 30 September 2026. Your project, counts and status will differ."
        }
      },
      {
        "title": "Managed workspace versus the owner’s workspace",
        "body": [
          "A partner works in a delegated managed workspace: only the panels for granted scopes appear, and each action is checked against the client’s plan and the partner’s current scopes. The owner’s full workspace keeps every other tool, including Sticker Lab, launch administration, bot connection, billing and settings. Revoking a scope removes the matching managed panel immediately."
        ]
      },
      {
        "title": "Change or remove access",
        "body": [],
        "steps": [
          "Find the existing partner access entry for the selected project.",
          "Change only the scopes you intend to alter and use Save permissions.",
          "Use Revoke when you want to end access. Read the confirmation and verify the resulting status.",
          "Review client work and saved configurations separately; removing access is not deleting the client project."
        ]
      },
      {
        "title": "What never transfers",
        "body": [
          "These scopes do not grant project ownership, billing or subscription ownership, wallets, private keys, treasury control, production deployment or launch execution, or platform administration. A partner’s membership in the program alone grants no client access."
        ]
      },
      {
        "title": "Verification limit",
        "body": [
          "The owner invitation form and seven scopes were inspected live. Invitation acceptance, managed-project switching and revocation were reviewed in implementation but were not exercised with a real approved partner, to avoid granting access during a documentation audit."
        ]
      }
    ],
    "related": [
      "partner-program-overview",
      "partner-apply",
      "create-project",
      "upgrade-billing",
      "mission-defaults"
    ]
  },
  {
    "id": "create-launch",
    "category": "launcher",
    "title": "Create a draft launch and edit its details",
    "summary": "Prepare a launch record without deploying a contract or publishing immediately.",
    "audience": "Owners and authorized launch managers",
    "location": "Launch Control → New launch",
    "prerequisites": [
      "A selected project",
      "Saved Project Profile identity recommended"
    ],
    "sections": [
      {
        "title": "Create the draft",
        "body": [],
        "steps": [
          "Open Launch Control and confirm the selected project.",
          "Choose New launch. The dialog prefills values from Project Profile without modifying that profile.",
          "Review Token name, Ticker, Chain and Public launch slug. Use a unique valid slug for this launch page.",
          "Read the timezone recorded from this device.",
          "Choose Create draft launch. The new launch starts in Draft. Nothing is saved merely by opening the dialog.",
          "Select the launch and open Details to edit supported launch information. Use Save launch details after changes."
        ]
      },
      {
        "title": "Expected result",
        "body": [
          "The launch appears under Project launches and can be selected independently of other launches belonging to the same project. A draft is a launch record, not a deployed token. A public launch page requires the project profile to be published and the launch to leave Draft."
        ]
      },
      {
        "title": "Common mistakes",
        "body": [
          "Do not reuse an existing launch slug, confuse the launch slug with the project slug, or expect creation to execute a transaction. Multiple launches under one project still share that project’s official identity."
        ]
      }
    ],
    "related": [
      "launch-schedule",
      "launch-lifecycle",
      "publish-profile",
      "contract-gates"
    ]
  },
  {
    "id": "launch-schedule",
    "category": "launcher",
    "title": "Set an exact launch time or launch window",
    "summary": "Save the schedule and review reminder arming and communication separately.",
    "audience": "Authorized launch managers",
    "location": "Launch Control → select launch → Schedule",
    "prerequisites": [
      "A saved draft or eligible launch"
    ],
    "sections": [
      {
        "title": "Set the schedule",
        "body": [],
        "steps": [
          "Select the correct launch and open Schedule.",
          "Read the device timezone displayed by the form. Inputs are local to this device and stored as absolute timestamps.",
          "Choose Schedule mode. Use the offered exact-time mode for a single time or Launch window for a start and end.",
          "Enter the required time or Window start and Window end. Ensure the end is later than the start.",
          "Press Save launch details and read Saved schedule.",
          "Check Reminder state. Countdown reminders remain unarmed until the launch advances to Launch approaching.",
          "If a previously saved schedule changed, review the separate watcher notification decision in Broadcasts."
        ]
      },
      {
        "title": "Timezone and reminder limits",
        "body": [
          "A recorded timezone label can differ from the device timezone in which you are editing. The current form states that arbitrary timezone conversion is not provided. A window’s countdown uses its start. Read the displayed absolute result after saving."
        ]
      },
      {
        "title": "Common mistakes",
        "body": [
          "Saving the date does not automatically arm countdowns or notify watchers of a change. Advance the lifecycle before the reminder due time and make the communication decision explicitly."
        ]
      }
    ],
    "related": [
      "schedule-change",
      "watch-delivery",
      "launch-lifecycle"
    ]
  },
  {
    "id": "launch-lifecycle",
    "category": "launcher",
    "title": "Understand the launch lifecycle and next action",
    "summary": "Follow the available action and its prerequisite instead of skipping stages.",
    "audience": "Project launch operators",
    "location": "Launch Control → select launch → Overview",
    "prerequisites": [
      "A launch record"
    ],
    "sections": [
      {
        "title": "Current lifecycle",
        "body": [],
        "rows": [
          [
            "Draft",
            "A saved launch preparation record."
          ],
          [
            "Announced",
            "Launch announcement stage after leaving Draft."
          ],
          [
            "Watchlist open",
            "Eligible members can opt in; countdown delivery can still be unarmed."
          ],
          [
            "Launch approaching",
            "Countdown delivery becomes armed according to schedule and eligibility."
          ],
          [
            "Contract pending",
            "Official registration can be offered only when required deployment evidence is verified."
          ],
          [
            "Official contract registered",
            "The launch has an evidence-bound official contract record. This alone sends no messages."
          ],
          [
            "Live",
            "The eligible live transition has completed. Do not equate an editable label with a trade or liquidity transaction."
          ],
          [
            "Completed",
            "The launch lifecycle has reached its completion state."
          ]
        ]
      },
      {
        "title": "Advance carefully",
        "body": [],
        "steps": [
          "Open Overview and read the current stage and next action.",
          "If an action is blocked, read the specific missing prerequisite and use the linked control to address it.",
          "Review the action’s effects before confirming. The lifecycle rail is informational rather than a set of unrestricted stage buttons.",
          "Verify the new state and then decide whether a separate communication action is needed."
        ]
      },
      {
        "title": "Scope",
        "body": [
          "Preparing schedules and watcher communications does not bypass verified contract or mainnet gates. Owner-only test and deployment tools are not public customer launch features. Cartel AI Operator and liquidity operations are not documented as available public tools."
        ]
      }
    ],
    "related": [
      "create-launch",
      "launch-schedule",
      "share-watchlist",
      "contract-gates"
    ]
  },
  {
    "id": "contract-gates",
    "category": "launcher",
    "title": "Official contract, treasury setup and public launcher limits",
    "summary": "Read the verified deployment gates without treating preparation as execution.",
    "audience": "Project owners reviewing launch readiness",
    "location": "Launch Control → Deploy & Contract",
    "prerequisites": [
      "An eligible launch for any enabled action"
    ],
    "sections": [
      {
        "title": "What is actually available",
        "body": [
          "Deploy & Contract exposes launch readiness, treasury signer preparation and evidence-bound registration controls according to the launch and role. There is no unrestricted public token-factory or liquidity execution workflow in the audited product. Platform-owner Testnet Lab and Mainnet Deployment navigation is not a standard customer capability."
        ]
      },
      {
        "title": "Treasury preparation",
        "body": [
          "Where the form is offered, it records three public 0x signer wallet addresses for a fixed 2-of-3 treasury. These are three signers for one treasury, not three token-recipient wallets. Saving signer wallets does not create a Safe, sign a transaction, move funds or authorize launch. A Safe is a wallet requiring the configured approvals for its transactions. Never enter a seed phrase or private key."
        ]
      },
      {
        "title": "Read registration readiness",
        "body": [],
        "steps": [
          "Select the intended launch and open Deploy & Contract.",
          "Read Official contract, Why and What happens next. If verified production deployment evidence is missing, registration remains blocked.",
          "At the eligible Contract pending stage, any offered registration derives the address from a verified deployment record rather than accepting an arbitrary typed address.",
          "Review the recorded result and registration history. Corrections retain earlier history rather than overwriting it.",
          "If you intend to communicate a registered contract, review Notify watchers and Post to community separately. Registration or correction alone does not notify or post."
        ]
      },
      {
        "title": "Current protected PEPECARTEL path",
        "body": [
          "The live PEPECARTEL launch showed its protected production path blocked pending its specific prerequisites. This help center does not instruct users to bypass that state, use owner-only tools or perform mainnet/liquidity actions. A generic deployment request, where offered to an eligible project, is a request record rather than a signed deployment transaction."
        ]
      },
      {
        "title": "What to do next",
        "body": [
          "Continue the identity, schedule, community and communications tasks that are available. Actual contract execution and financial actions need their separately authorized operational process; they were not performed in this audit."
        ]
      }
    ],
    "related": [
      "launch-lifecycle",
      "watch-delivery",
      "network-browse",
      "safety-states"
    ]
  },
  {
    "id": "publish-profile",
    "category": "launcher",
    "title": "Publish your Project Profile on Cartel Network",
    "summary": "Control discovery using the existing visibility field and saved state.",
    "audience": "Owners and authorized identity editors",
    "location": "Project Profile → Visibility",
    "prerequisites": [
      "A valid saved identity and public slug"
    ],
    "sections": [
      {
        "title": "Choose visibility",
        "body": [],
        "steps": [
          "Open Project Profile and review Identity, About, Links and applicable media.",
          "Choose Visibility in the profile studio.",
          "Set Discovery status to Published when you intend the profile to appear publicly. Draft and hidden profiles stay behind authenticated project access.",
          "Press Save changes. The current unsaved preview is not proof that the public page changed.",
          "Use View public page or View Network Profile and inspect the saved public result."
        ]
      },
      {
        "title": "Public launch pages",
        "body": [
          "A public launch page also requires the project profile to be published and the launch to leave Draft. Publishing the profile alone does not publish every draft launch or deploy a contract."
        ]
      },
      {
        "title": "If the page is unavailable",
        "body": [
          "Check the selected project, slug validity, saved visibility and launch stage. Private or draft information should not be treated as publicly shareable just because it is visible in your authenticated studio."
        ]
      }
    ],
    "related": [
      "project-identity",
      "project-links",
      "network-browse",
      "create-launch"
    ]
  },
  {
    "id": "network-browse",
    "category": "launcher",
    "title": "Browse Cartel Network projects, launches and signals",
    "summary": "Use public discovery pages and read supplied information carefully.",
    "audience": "Public visitors and signed-in users",
    "location": "Cartel Network",
    "prerequisites": [],
    "sections": [
      {
        "title": "Browse",
        "body": [],
        "steps": [
          "Open Cartel Network from the public site or authenticated navigation.",
          "Use the available Projects, Upcoming Launches and Signals views.",
          "Open a project or launch card to read its profile, official links, launch schedule and displayed states.",
          "Use the project’s offered Launch Watch link if you choose to follow that particular launch."
        ]
      },
      {
        "title": "What the network represents",
        "body": [
          "Profiles and launch information are published by project accounts. Listings, authenticated project states and official contract registration describe particular product records. They are not investment advice, independent audits, endorsements or guarantees of token safety."
        ]
      },
      {
        "title": "If your project is absent",
        "body": [
          "Check that Project Profile is saved as Published. Check the launch has left Draft before expecting its public launch page. Do not copy owner-only preview or editor URLs to visitors."
        ]
      }
    ],
    "related": [
      "publish-profile",
      "watcher-controls",
      "safety-states"
    ]
  },
  {
    "id": "account-controls",
    "category": "account-settings",
    "title": "Find account, project settings and mobile navigation",
    "summary": "Use the existing settings hub without expecting unbuilt administration screens.",
    "audience": "Signed-in users",
    "location": "Settings & Billing; Account menu; Project selector",
    "prerequisites": [
      "A signed-in account"
    ],
    "sections": [
      {
        "title": "Find a control",
        "body": [],
        "steps": [
          "Use Project selector to choose the project you intend to configure.",
          "Open Settings & Billing. Plan & Billing is the subscription entry point; Service Partner access is the scoped partner invitation control.",
          "Use Project Identity, Community & Telegram, Brand or Assets links to open their actual settings pages.",
          "Use Account menu → Sign out when you want to end the website session. It does not delete the project or uninstall the Telegram bot."
        ]
      },
      {
        "title": "Mobile navigation",
        "body": [
          "On narrow screens, use the navigation menu for modules not shown in the primary mobile tabs. The primary mobile destinations are HQ, Launch, Community and Lab. Check the selected project before sending or saving."
        ]
      },
      {
        "title": "Currently limited account administration",
        "body": [
          "General team roster/access management and Cartel AI Operator are labeled Planned in Settings. This does not negate the separate live Service Partner access panel. The audited account menu offers Sign out, not a complete profile, password-reset or ownership-transfer administration suite."
        ]
      },
      {
        "title": "If a feature is missing",
        "body": [
          "Check project, role, delegated scopes and plan. A platform owner can see Owner Console, Testnet Lab and Mainnet Deployment; ordinary users should not expect those navigation items."
        ]
      }
    ],
    "related": [
      "create-project",
      "plans",
      "partner-access",
      "troubleshoot-access"
    ]
  },
  {
    "id": "troubleshoot-telegram",
    "category": "troubleshooting",
    "title": "Telegram connection problems",
    "summary": "Work through the current project, active link and group permissions in order.",
    "audience": "Community operators",
    "location": "Community Command → Telegram",
    "prerequisites": [
      "Access to the intended Telegram account and group"
    ],
    "sections": [
      {
        "title": "Connection checklist",
        "body": [],
        "steps": [
          "Confirm the selected Cartel HQ project and intended Telegram group.",
          "If the personal account is pending, open the fresh private connection link and tap Start using the intended Telegram account.",
          "If the one-time group link expired, create a fresh one. Use /cartelhq in an already-installed group while that link is active.",
          "Confirm you are a group administrator and the bot is an administrator with Change Group Info.",
          "Return to Telegram tab and use Re-check status for the intended group. Read Capability & technical detail.",
          "Fix the reported reason, then check again. If the Telegram service itself is unavailable, do not keep reinstalling the bot to solve a platform-service issue."
        ]
      },
      {
        "title": "Symptom guide",
        "body": [],
        "rows": [
          [
            "Personal account connected but no group",
            "Complete the separate Connect Community flow."
          ],
          [
            "Only one group added",
            "Telegram permits one group per flow; repeat Connect another community if your plan allows it."
          ],
          [
            "Basic group cannot set official sticker set",
            "That optional Telegram capability requires an eligible supergroup; pack links/native stickers can still work."
          ],
          [
            "Welcome buttons missing",
            "Save official links and choose an eligible launch in the welcome dialog."
          ],
          [
            "Bot removed or permissions changed",
            "Restore the intended installation/permissions through the product setup and Re-check status."
          ]
        ]
      },
      {
        "title": "Report useful information",
        "body": [
          "Record the module, exact error, group type and time. Share only the information needed to diagnose it. Do not include passwords, one-time connection links, bot credentials or private member messages."
        ]
      }
    ],
    "related": [
      "connect-telegram-account",
      "connect-group",
      "bot-permissions",
      "welcome-message"
    ]
  },
  {
    "id": "troubleshoot-delivery",
    "category": "troubleshooting",
    "title": "A message, reminder or sticker did not arrive",
    "summary": "Distinguish audience, queue state, Telegram confirmation and schedule eligibility.",
    "audience": "Communications and Sticker Drops operators",
    "location": "The relevant Broadcasts, Inbox, Launch Watch or Sticker Drops history",
    "prerequisites": [
      "Access to the affected project"
    ],
    "sections": [
      {
        "title": "Check in this order",
        "body": [],
        "steps": [
          "Identify the channel: group broadcast, watcher DM, one Inbox reply, pack publication or recurring drop.",
          "Confirm the selected project and exact target group, launch or conversation.",
          "Read the operation’s returned status and history. Queued or processing is not confirmed delivery.",
          "For group sends, Re-check status and permissions. For watcher sends, inspect active opt-ins and relevant member eligibility/preferences.",
          "For countdowns, inspect the saved schedule, device timezone, Launch approaching state and due time.",
          "For Sticker Drops, inspect Enabled/Paused, project emergency pause, time window, cap, published pack and Delivery history. Allow for the five-minute scheduler check.",
          "If the outcome is unconfirmed, check the actual Telegram destination where you can before retrying. Use a provided safe retry instead of creating duplicate sends."
        ]
      },
      {
        "title": "Common causes",
        "body": [],
        "rows": [
          [
            "Broadcast rejected",
            "Text/caption length or saved logo requirements; branded total is 1,024 characters."
          ],
          [
            "Watcher audience smaller than group",
            "Only explicit eligible watch opt-ins are included."
          ],
          [
            "Countdown missed",
            "The launch was not armed before the due time or the member disabled countdowns."
          ],
          [
            "Sticker Drops late",
            "Scheduler cadence, cap, active window, pause or bot error."
          ],
          [
            "Inbox thread absent",
            "Capture off, command/group message, or ambiguous relationship across projects."
          ]
        ]
      },
      {
        "title": "Do not assume",
        "body": [
          "A saved schedule is not a watcher announcement. Published pack is not a recurring drop. Motion Live is not a community message. A successful contract registration is not a watcher notification."
        ]
      }
    ],
    "related": [
      "group-broadcast",
      "watch-delivery",
      "sticker-drops",
      "project-inbox"
    ]
  },
  {
    "id": "sticker-failures",
    "category": "troubleshooting",
    "title": "Sticker generation, quality or motion is blocked",
    "summary": "Use the failure stage and preserve successful work rather than restarting everything.",
    "audience": "Sticker tools operators",
    "location": "Sticker Studio, Quality & Release or Motion Studio",
    "prerequisites": [
      "A saved project pack"
    ],
    "sections": [
      {
        "title": "Recover deliberately",
        "body": [],
        "steps": [
          "Allow the pack and provider status to finish loading. Refresh status to inspect existing work.",
          "Check project access, Pro allowance and whether the provider is configured. A disabled generation button can reflect one of those prerequisites.",
          "Read the failure stage: generation, background removal, transparency, browser alpha, cutout, Telegram preparation or release.",
          "Keep successful versions. Retry only the failing step when the offered recovery allows it.",
          "Review the resulting image or motion visually. Do not accept a fake checkerboard or unwanted border as transparent artwork.",
          "For publication, wait for all checks to finish and confirm a selected Ready community.",
          "For live stickers, use candidate review/replacement; do not expect direct regeneration to overwrite the Telegram set."
        ]
      },
      {
        "title": "Motion-specific recovery",
        "body": [
          "Generation, approving Current Motion, preparing a Telegram derivative and releasing to the pack are separate. Read each confirmation for paid work and effects. A normalization retry can reuse completed processing rather than recreating motion. Nothing should be assumed released merely because a preview exists."
        ]
      },
      {
        "title": "Prevent duplicate costs",
        "body": [
          "Do not repeatedly press generation while a run is processing. A failed A/B/C variation does not erase the current successful static image. If provider status is unknown, re-check before starting new work."
        ]
      }
    ],
    "related": [
      "sticker-pack",
      "sticker-release",
      "motion-studio",
      "plans"
    ]
  },
  {
    "id": "troubleshoot-access",
    "category": "troubleshooting",
    "title": "Missing controls, upgrade gates and wrong-project data",
    "summary": "Check account, role, scope and selected project before assuming a feature is broken.",
    "audience": "All users",
    "location": "The affected module and Settings & Billing",
    "prerequisites": [],
    "sections": [
      {
        "title": "Access checklist",
        "body": [],
        "steps": [
          "Confirm you are signed in to the intended account.",
          "Check the project selector and page project label. Different projects have separate data and plan state.",
          "If you work as a Service Partner, review the specific scopes granted for this client. Approval alone gives no client access.",
          "Open Plan & Billing to check the actual selected project’s plan. Complete Project Identity if checkout is gated.",
          "Allow loading to finish. If the displayed operation failed, use the offered Retry or refresh that view and read the resulting error.",
          "For Mini App access, open it inside Telegram through the bot; ordinary website sign-in does not supply Telegram context."
        ]
      },
      {
        "title": "Expected limitations",
        "body": [
          "Owner-only administrative and deployment tools are not customer features. Delegated Missions access does not expose all Telegram/admin actions. The client retains billing and ownership. General ownership transfer and team-roster management are not verified public workflows."
        ]
      },
      {
        "title": "Authentication boundary",
        "body": [
          "Use the current sign-in and email confirmation flow. Do not send passwords or one-time codes to another person to troubleshoot access. If the product does not offer a recovery control, this guide cannot confirm a hidden workaround."
        ]
      }
    ],
    "related": [
      "create-account",
      "create-project",
      "plans",
      "partner-access",
      "mini-app-entry"
    ]
  },
  {
    "id": "safety-states",
    "category": "faq",
    "title": "What verified, connected and official mean",
    "summary": "Read platform states as records of specific checks, not broad safety claims.",
    "audience": "Everyone reading project or launch information",
    "location": "Cartel Network and the relevant authenticated status panels",
    "prerequisites": [],
    "sections": [
      {
        "title": "Read states literally",
        "body": [],
        "rows": [
          [
            "Authenticated account",
            "The account has completed the product’s authentication flow."
          ],
          [
            "Connected / Ready Telegram group",
            "The connection and checked bot requirements are satisfied at the time of checking."
          ],
          [
            "Published profile",
            "The project chose a public discovery state and saved it."
          ],
          [
            "Official contract registered",
            "The launch has an evidence-bound contract registration record."
          ],
          [
            "Delivered notification",
            "The tracked send returned a confirmed Telegram result."
          ],
          [
            "Outcome unconfirmed",
            "The send result is unknown; it is not proof of success or failure."
          ]
        ]
      },
      {
        "title": "Limits",
        "body": [
          "None of these labels guarantees that a token is safe, profitable, independently audited or endorsed. Public project information can be supplied by the project. Check official destinations and deployment evidence relevant to your own decision."
        ]
      },
      {
        "title": "Security basics",
        "body": [
          "Never enter a seed phrase or private key in project forms or share them with a partner. Public wallet addresses are different from private keys. A delegated partner scope is not wallet or treasury control."
        ]
      }
    ],
    "related": [
      "contract-gates",
      "watch-delivery",
      "partner-access",
      "network-browse"
    ]
  },
  {
    "id": "faq-glossary",
    "category": "faq",
    "title": "Frequently asked questions and plain-language glossary",
    "summary": "Quick answers to the most common setup and terminology questions.",
    "audience": "New owners, members and partners",
    "location": "Documentation",
    "prerequisites": [],
    "sections": [
      {
        "title": "Frequently asked questions",
        "body": [],
        "rows": [
          [
            "Can I start without a payment card?",
            "Yes. The advertised Free plan requires no card and includes the project/community foundation and welcome tools."
          ],
          [
            "Does creating an account install the bot?",
            "No. Personal Telegram connection and group installation are separate steps."
          ],
          [
            "Can one project have several Telegram groups?",
            "Where your account/plan permits it, yes. They share one project identity. Use separate projects for separate token/client identities."
          ],
          [
            "Are all group members automatically watchers?",
            "No. Each watcher must follow the launch’s private bot link and tap Start."
          ],
          [
            "Does setting the date start countdowns?",
            "No. Countdown delivery arms at Launch approaching and must be armed before the due time."
          ],
          [
            "Can I reply to members from the website?",
            "Yes. The verified Project Inbox includes Send through bot for an eligible captured conversation, subject to plan and scope."
          ],
          [
            "Can I create animated stickers?",
            "The verified Motion Studio supports creation, approval, preparation and explicit release. It is separate from posting a community message."
          ],
          [
            "Does publishing a pack start Sticker Drops?",
            "No. Create the schedule and deliberately enable it."
          ],
          [
            "Can a partner own my billing or wallet?",
            "The available partner scopes do not grant those controls. Keep the project in the client’s account."
          ],
          [
            "Is the Affiliate Program open?",
            "No. It remains closed and deferred in the audited production state."
          ],
          [
            "Can anyone execute a mainnet launch?",
            "No unrestricted public mainnet or liquidity workflow was verified. Respect the current role and evidence gates."
          ],
          [
            "Why do instructions mention a feature I cannot see?",
            "Check the selected project, role, scope and plan. Some paths require Telegram or an approved partner account."
          ]
        ]
      },
      {
        "title": "Glossary",
        "body": [],
        "rows": [
          [
            "Project / workspace",
            "The isolated container for one identity, its settings, assets, packs, launches and connected groups."
          ],
          [
            "Community",
            "A Telegram group connected to the selected project."
          ],
          [
            "Bot",
            "The @PepeCartelHQBot account that handles supported Telegram setup, messages and actions."
          ],
          [
            "Mini App",
            "An embedded interface opened within Telegram that requires Telegram context."
          ],
          [
            "Ticker",
            "A short token/project symbol, such as the project’s chosen symbol."
          ],
          [
            "Chain",
            "The blockchain named for the project or launch."
          ],
          [
            "Wallet address",
            "A public destination/identifier. It is not a private key or seed phrase."
          ],
          [
            "Safe / 2-of-3",
            "A treasury wallet configuration where two of three configured signers approve its actions."
          ],
          [
            "Opt-in",
            "A member’s explicit choice to watch a launch."
          ],
          [
            "CTA",
            "A call-to-action button, such as an invitation to open Launch Watch."
          ],
          [
            "Scope",
            "A named permission granted to a Service Partner for a specific project."
          ],
          [
            "Queued",
            "Recorded for processing; not yet confirmed delivered."
          ],
          [
            "Transparency / alpha",
            "Real transparent pixels in an image, rather than a background painted to look transparent."
          ]
        ]
      }
    ],
    "related": [
      "first-session",
      "plans",
      "troubleshoot-telegram",
      "troubleshoot-delivery",
      "safety-states"
    ]
  }
];
