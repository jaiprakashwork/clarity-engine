export function getDecision(state) {

  // DEBUG (optional)
  // console.log(state);

  // RULE 1 — NO LEADS = SURVIVAL
  if (
    state.leadFlow === "Almost no leads" ||
    state.leadFlow === "Some leads but inconsistent"
  ) {
    return {
      primary_action: "Do one focused client-acquisition action today.",
      reason: "Without consistent leads, nothing else compounds.",
      ignore_today: "Content, tools, systems, and long-term planning.",
      confidence_line: "This is the highest leverage move right now."
    };
  }

  // RULE 2 — FOLLOW-UP LEAK
  if (
    state.followup === "No, it’s manual and random" ||
    state.followup === "Somewhat, but inconsistent"
  ) {
    return {
      primary_action: "Follow up with every warm or past lead today.",
      reason: "Revenue is leaking due to inconsistent follow-up.",
      ignore_today: "New ideas, rebranding, or changing offers.",
      confidence_line: "Closing loops beats starting new ones."
    };
  }

  // RULE 3 — OFFER NOT VALIDATED
  if (
    state.offer === "Still experimenting" &&
    state.revenue !== "$10k+"
  ) {
    return {
      primary_action: "Talk to 3 past or current clients to refine your offer.",
      reason: "Clear positioning unlocks growth faster than more effort.",
      ignore_today: "Ads, funnels, or scaling strategies.",
      confidence_line: "Clarity precedes scale."
    };
  }

  // RULE 4 — OVERWHELM OVERRIDE
  if (state.overwhelm === "Extremely overwhelmed") {
    return {
      primary_action: "Finish one high-impact task you’ve been avoiding.",
      reason: "Avoidance is costing more momentum than any wrong decision.",
      ignore_today: "Planning, reorganizing, or consuming advice.",
      confidence_line: "Progress restores clarity."
    };
  }

  // DEFAULT — PROOF & DELIVERY
  return {
    primary_action: "Improve client delivery or results today.",
    reason: "Retention and proof compound faster than expansion.",
    ignore_today: "Starting new projects or tools.",
    confidence_line: "This keeps the business moving forward."
  };
}
