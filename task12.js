// TASK 12: NETFLIX SUBSCRIPTION SYSTEM

console.log("\n--- Netflix Subscription System ---");

function getPlanBenefits(plan) {
  const p = plan.toLowerCase();

  return p === "mobile"   ? "Mobile Plan: 1 Screen (480p SD) - Mobile/Tablet only"
       : p === "basic"    ? "Basic Plan: 1 Screen (720p HD) - All devices"
       : p === "standard" ? "Standard Plan: 2 Screens (1080p FHD) - All devices"
       : p === "premium"  ? "Premium Plan: 4 Screens (4K+HDR Ultra HD) - All devices"
       : "Unknown Plan Selection.";
}

console.log(getPlanBenefits("standard"));
console.log(getPlanBenefits("Premium"));